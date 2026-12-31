import type GraphDriveItemInterface from '@/model/api/GraphDriveItemInterface';
import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';
import type GraphListInterface from '@/model/api/GraphListInterface';
import type GraphPermissionInterface from '@/model/api/GraphPermissionInterface';
import type GraphPermissionListInterface from '@/model/api/GraphPermissionListInterface';
import type GraphRoleInterface from '@/model/api/GraphRoleInterface';
import type GrantInterface from '@/model/GrantInterface';
import type PermissionListInterface from '@/model/PermissionListInterface';
import type PersonInterface from '@/model/PersonInterface';
import type RoleInterface from '@/model/RoleInterface';
import type ShareOutgoingInterface from '@/model/ShareOutgoingInterface';
import type ShareReceivedInterface from '@/model/ShareReceivedInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import type OpenCloudItemClient from '@/service/OpenCloudItemClient';
import OpenCloudPersonClient from '@/service/OpenCloudPersonClient';
import PathCleaner from '@/service/PathCleaner';

interface OpenCloudShareClientLinkOptionInterface {
    expires?: string;
    name?: string;
    password?: string;
    type: string;
}

interface OpenCloudShareClientShareOptionInterface {
    expires?: string;
    recipients: PersonInterface[];
    role: string;
}

interface OpenCloudShareClientUpdateOptionInterface {
    /** null removes the expiry */
    expires?: string | null;
    name?: string;
    role?: string;
    type?: string;
}

const ROLE_TARGETS: Record<string, string> = {
    '@Resource.File':   'file',
    '@Resource.Folder': 'folder',
    '@Resource.Root':   'space',
};

export default class OpenCloudShareClient {
    protected readonly http: OpenCloudHTTPClient;
    protected readonly item: OpenCloudItemClient;

    constructor(http: OpenCloudHTTPClient, item: OpenCloudItemClient) {
        this.http = http;
        this.item = item;
    }

    async accept(reference: string): Promise<ShareReceivedInterface> {
        const share = await this.findReceived(reference);
        if (share.accepted === false) {
            await this.http.sendJSON('POST', `/graph/v1beta1/drives/${encodeURIComponent(share.sharesSpaceId)}/root/children`, {remoteItem: {id: share.itemId}});
        }

        return {...share, accepted: true};
    }

    async createLink(space: SpaceInterface, path: string, {expires, name, password, type}: OpenCloudShareClientLinkOptionInterface): Promise<GrantInterface> {
        const permission = await this.http.sendJSON<GraphPermissionInterface>('POST', `${await this.path(space, path)}/createLink`, {
            displayName:        name,
            expirationDateTime: expires,
            password,
            type,
        });

        return this.toGrant(permission, []);
    }

    async decline(reference: string): Promise<ShareReceivedInterface> {
        const share = await this.findReceived(reference);
        if (share.accepted === true) {
            await this.http.sendJSON('DELETE', this.receivedPath(share));
        }

        return {...share, accepted: false};
    }

    protected async findReceived(reference: string): Promise<ShareReceivedInterface> {
        const shares = await this.getReceived();
        const found  = shares.filter((share) => share.id === reference || share.itemId === reference);
        const named  = found.length > 0 ? found : shares.filter((share) => share.name.toLowerCase() === reference.toLowerCase());

        if (named.length !== 1) {
            const hint = named.length === 0 ? 'nothing with that name or ID is shared with you' : `pass one of these IDs: ${named.map((share) => `${share.id} (from ${share.by})`).join(', ')}`;
            throw new OpenCloudExceptionInvalidInput(`"${reference}" is not a unique share, ${hint}`);
        }

        return named[0]!;
    }

    async getOutgoing(): Promise<ShareOutgoingInterface[]> {
        const list  = await this.http.getJSON<GraphListInterface<GraphDriveItemInterface>>('/graph/v1beta1/me/drive/sharedByMe');
        const roles = await this.getRoles();

        return (list.value ?? []).map((item) => ({
            folder: item.folder !== undefined ? true as const : undefined,
            grants: (item.permissions ?? []).map((permission) => this.toGrant(permission, roles)),
            id:     item.id ?? '',
            path:   PathCleaner.join(item.parentReference?.path ?? '', item.name ?? ''),
            space:  (item.parentReference?.driveId ?? '').split('!')[0]!,
        }));
    }

    async getPermissions(space: SpaceInterface, path: string): Promise<PermissionListInterface> {
        const list  = await this.http.getJSON<GraphPermissionListInterface>(`${await this.path(space, path)}/permissions`);
        const roles = await this.getRoles();

        return {
            grants: (list.value ?? []).map((permission) => this.toGrant(permission, roles)),
            roles:  (list['@libre.graph.permissions.roles.allowedValues'] ?? []).map((role) => this.toRole(role)),
        };
    }

    async getReceived(): Promise<ShareReceivedInterface[]> {
        const list  = await this.http.getJSON<GraphListInterface<GraphDriveItemInterface>>('/graph/v1beta1/me/drive/sharedWithMe');
        const roles = await this.getRoles();

        return (list.value ?? []).map((item) => {
            const permission = item.remoteItem?.permissions?.[0];

            return {
                accepted:      item['@client.synchronize'] === true,
                by:            item.remoteItem?.createdBy?.user?.displayName,
                folder:        (item.folder ?? item.remoteItem?.folder) !== undefined ? true as const : undefined,
                hidden:        item['@UI.Hidden'] === true ? true as const : undefined,
                id:            item.id ?? '',
                itemId:        item.remoteItem?.id ?? '',
                name:          item.name ?? '',
                role:          permission === undefined ? undefined : this.toGrant(permission, roles).role,
                sharesSpaceId: item.parentReference?.driveId ?? '',
            };
        });
    }

    async getRoles(): Promise<RoleInterface[]> {
        const roles = await this.http.getJSON<GraphRoleInterface[]>('/graph/v1beta1/roleManagement/permissions/roleDefinitions');

        return roles.map((role) => this.toRole(role));
    }

    /** shares and links hang on an item, those of a space on its root */
    protected async path(space: SpaceInterface, path: string): Promise<string> {
        const drive = `/graph/v1beta1/drives/${encodeURIComponent(space.id)}`;
        if (PathCleaner.clean(path) === '') {
            return `${drive}/root`;
        }

        const item = await this.item.getRaw(space, path);

        return `${drive}/items/${encodeURIComponent(item.id ?? '')}`;
    }

    protected receivedPath(share: ShareReceivedInterface): string {
        return `/graph/v1beta1/drives/${encodeURIComponent(share.sharesSpaceId)}/items/${encodeURIComponent(share.id)}`;
    }

    async remove(space: SpaceInterface, path: string, id: string): Promise<void> {
        await this.http.sendJSON('DELETE', `${await this.path(space, path)}/permissions/${encodeURIComponent(id)}`);
    }

    /** role names repeat between files, folders and spaces, only the ones allowed on this item count */
    protected async resolveRole(space: SpaceInterface, path: string, reference: string): Promise<RoleInterface> {
        const {roles} = await this.getPermissions(space, path);
        const role    = roles.find((entry) => entry.id === reference || entry.name.toLowerCase() === reference.toLowerCase());
        if (role === undefined) {
            throw new OpenCloudExceptionInvalidInput(`There is no role "${reference}" here, possible are: ${roles.map((entry) => entry.name).join(', ')}`);
        }

        return role;
    }

    async setHidden(reference: string, hidden: boolean): Promise<ShareReceivedInterface> {
        const share = await this.findReceived(reference);

        await this.http.sendJSON('PATCH', this.receivedPath(share), {'@UI.Hidden': hidden});

        return {...share, hidden: hidden ? true : undefined};
    }

    async setLinkPassword(space: SpaceInterface, path: string, id: string, password: string): Promise<void> {
        await this.http.sendJSON('POST', `${await this.path(space, path)}/permissions/${encodeURIComponent(id)}/setPassword`, {password});
    }

    async share(space: SpaceInterface, path: string, {expires, recipients, role: reference}: OpenCloudShareClientShareOptionInterface): Promise<GrantInterface[]> {
        const role = await this.resolveRole(space, path, reference);
        const list = await this.http.sendJSON<GraphListInterface<GraphPermissionInterface>>('POST', `${await this.path(space, path)}/invite`, {
            expirationDateTime: expires,
            recipients:         recipients.map((person) => ({'@libre.graph.recipient.type': person.kind, objectId: person.id})),
            roles:              [role.id],
        });

        return (list.value ?? []).map((permission) => this.toGrant(permission, [role]));
    }

    protected toGrant(permission: GraphPermissionInterface, roles: RoleInterface[]): GrantInterface {
        const {group, user} = permission.grantedToV2 ?? {};
        const roleId        = permission.roles?.[0];

        return {
            expires: permission.expirationDateTime ?? undefined,
            id:      permission.id,
            link:    permission.link === undefined ? undefined : {
                name:     permission.link['@libre.graph.displayName'] === '' ? undefined : permission.link['@libre.graph.displayName'],
                password: permission.hasPassword === true,
                type:     permission.link.type ?? '',
                url:      permission.link.webUrl ?? '',
            },
            role:    roles.find((role) => role.id === roleId)?.name ?? roleId,
            to:      this.toPerson(user, group),
        };
    }

    protected toPerson(user?: GraphIdentityInterface, group?: GraphIdentityInterface): PersonInterface | undefined {
        if (user !== undefined) {
            return OpenCloudPersonClient.toUser(user);
        }

        return group === undefined ? undefined : OpenCloudPersonClient.toGroup(group);
    }

    protected toRole(role: GraphRoleInterface): RoleInterface {
        const condition = role.rolePermissions?.map((permission) => permission.condition ?? '').join(' ') ?? '';

        return {
            description: role.description,
            id:          role.id,
            name:        role.displayName ?? '',
            on:          Object.entries(ROLE_TARGETS).find(([key]) => condition.includes(key))?.[1],
        };
    }

    async update(space: SpaceInterface, path: string, id: string, {expires, name, role, type}: OpenCloudShareClientUpdateOptionInterface): Promise<GrantInterface> {
        const permission = await this.http.sendJSON<GraphPermissionInterface>('PATCH', `${await this.path(space, path)}/permissions/${encodeURIComponent(id)}`, {
            expirationDateTime: expires,
            link:               name === undefined && type === undefined ? undefined : {'@libre.graph.displayName': name, type},
            roles:              role === undefined ? undefined : [(await this.resolveRole(space, path, role)).id],
        });

        return this.toGrant(permission, await this.getRoles());
    }
}
