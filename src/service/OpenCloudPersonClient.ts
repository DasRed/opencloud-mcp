import type GraphApplicationInterface from '@/model/api/GraphApplicationInterface';
import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';
import type GraphListInterface from '@/model/api/GraphListInterface';
import type GraphUserInterface from '@/model/api/GraphUserInterface';
import type PersonInterface from '@/model/PersonInterface';
import type UserInterface from '@/model/UserInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';

interface OpenCloudPersonClientUserOptionInterface {
    enabled?: boolean;
    language?: string;
    login?: string;
    mail?: string;
    name?: string;
    password?: string;
}

export default class OpenCloudPersonClient {
    protected readonly http: OpenCloudHTTPClient;

    constructor(http: OpenCloudHTTPClient) {
        this.http = http;
    }

    static toGroup(group: GraphIdentityInterface): PersonInterface {
        return {id: group.id ?? '', kind: 'group', name: group.displayName ?? ''};
    }

    static toUser(user: GraphUserInterface): UserInterface {
        return {
            enabled:  user.accountEnabled,
            groups:   user.memberOf?.map((group) => group.displayName ?? ''),
            id:       user.id ?? '',
            kind:     'user',
            language: user.preferredLanguage,
            login:    user.onPremisesSamAccountName,
            mail:     user.mail,
            name:     user.displayName ?? '',
        };
    }

    async addGroupMember(group: string, user: string): Promise<void> {
        await this.http.sendJSON('POST', `/graph/v1.0/groups/${encodeURIComponent(group)}/members/$ref`, {'@odata.id': `${this.http.url}/graph/v1.0/users/${user}`});
    }

    /** a user has exactly one role, assigning another one replaces it */
    async assignRole(user: string, role: string): Promise<string> {
        const application = await this.getApplication();
        const roles       = application.appRoles ?? [];
        const found       = roles.find((entry) => entry.id === role || entry.displayName?.toLowerCase() === role.toLowerCase());
        if (found === undefined) {
            throw new OpenCloudExceptionInvalidInput(`There is no role "${role}", the roles are: ${roles.map((entry) => entry.displayName).join(', ')}`);
        }

        await this.http.sendJSON('POST', `/graph/v1.0/users/${encodeURIComponent(user)}/appRoleAssignments`, {appRoleId: found.id, principalId: user, resourceId: application.id});

        return found.displayName ?? role;
    }

    async createGroup(name: string): Promise<PersonInterface> {
        return OpenCloudPersonClient.toGroup(await this.http.sendJSON<GraphIdentityInterface>('POST', '/graph/v1.0/groups', {displayName: name}));
    }

    async createUser(options: OpenCloudPersonClientUserOptionInterface): Promise<UserInterface> {
        return OpenCloudPersonClient.toUser(await this.http.sendJSON<GraphUserInterface>('POST', '/graph/v1.0/users', this.toBody(options)));
    }

    async deleteGroup(id: string): Promise<void> {
        await this.http.sendJSON('DELETE', `/graph/v1.0/groups/${encodeURIComponent(id)}`);
    }

    async deleteUser(id: string): Promise<void> {
        await this.http.sendJSON('DELETE', `/graph/v1.0/users/${encodeURIComponent(id)}`);
    }

    /** resolves an ID, login, name or mail address to exactly one user or group */
    async find(reference: string, kinds: PersonInterface['kind'][] = ['group', 'user']): Promise<PersonInterface> {
        const wanted = reference.trim();
        const found  = [
            ...(kinds.includes('user') ? await this.findUsers(wanted) : []),
            ...(kinds.includes('group') ? await this.findGroups(wanted) : []),
        ];
        const exact = found.filter((person) => [person.id, person.login, person.mail, person.name].some((value) => value?.toLowerCase() === wanted.toLowerCase()));

        if (exact.length === 1) {
            return exact[0]!;
        }

        const byId = exact.length === 0 ? await this.findById(wanted, kinds) : null;
        if (byId !== null) {
            return byId;
        }
        if (found.length === 0) {
            throw new OpenCloudExceptionInvalidInput(`OpenCloud knows no ${kinds.join(' or ')} "${wanted}"`);
        }

        const candidates = exact.length > 1 ? exact : found;
        throw new OpenCloudExceptionInvalidInput(`"${wanted}" is not unique or not exact, pass one of these IDs: ${candidates.map((person) => `${person.name} (${person.kind}, ${person.id})`).join(', ')}`);
    }

    protected async findById(id: string, kinds: PersonInterface['kind'][]): Promise<PersonInterface | null> {
        // only UUIDs are looked up, OpenCloud also takes login names here
        if (/^[0-9a-f-]{36}$/i.test(id) === false) {
            return null;
        }

        for (const kind of kinds) {
            try {
                const entry = await this.http.getJSON<GraphUserInterface>(`/graph/v1.0/${kind}s/${encodeURIComponent(id)}`);

                return kind === 'user' ? OpenCloudPersonClient.toUser(entry) : OpenCloudPersonClient.toGroup(entry);
            }
            catch {
                // not of this kind, or not visible to the user
            }
        }

        return null;
    }

    async findGroups(query?: string): Promise<PersonInterface[]> {
        const list = await this.http.getJSON<GraphListInterface<GraphIdentityInterface>>('/graph/v1.0/groups', this.toSearch(query));

        return (list.value ?? []).map((group) => OpenCloudPersonClient.toGroup(group));
    }

    async findUsers(query?: string): Promise<UserInterface[]> {
        const list = await this.http.getJSON<GraphListInterface<GraphUserInterface>>('/graph/v1.0/users', this.toSearch(query));

        return (list.value ?? []).map((user) => OpenCloudPersonClient.toUser(user));
    }

    protected async getApplication(): Promise<GraphApplicationInterface> {
        const list        = await this.http.getJSON<GraphListInterface<GraphApplicationInterface>>('/graph/v1.0/applications');
        const application = list.value?.[0];
        if (application === undefined) {
            throw new OpenCloudExceptionInvalidInput('OpenCloud returned no application with roles');
        }

        return application;
    }

    async getGroupMembers(id: string): Promise<UserInterface[]> {
        const members = await this.http.getJSON<GraphUserInterface[] | null>(`/graph/v1.0/groups/${encodeURIComponent(id)}/members`);

        return (members ?? []).map((user) => OpenCloudPersonClient.toUser(user));
    }

    async getMe(): Promise<UserInterface> {
        return OpenCloudPersonClient.toUser(await this.http.getJSON<GraphUserInterface>('/graph/v1.0/me', {$expand: 'memberOf'}));
    }

    async getRoles(): Promise<{id: string; name: string}[]> {
        return ((await this.getApplication()).appRoles ?? []).map((role) => ({id: role.id ?? '', name: role.displayName ?? ''}));
    }

    async getUser(id: string): Promise<UserInterface> {
        const user  = await this.http.getJSON<GraphUserInterface>(`/graph/v1.0/users/${encodeURIComponent(id)}`, {$expand: 'memberOf,appRoleAssignments'});
        const roles = await this.getRoles();

        return {
            ...OpenCloudPersonClient.toUser(user),
            role: roles.find((role) => role.id === user.appRoleAssignments?.[0]?.appRoleId)?.name,
        };
    }

    async removeGroupMember(group: string, user: string): Promise<void> {
        await this.http.sendJSON('DELETE', `/graph/v1.0/groups/${encodeURIComponent(group)}/members/${encodeURIComponent(user)}/$ref`);
    }

    async renameGroup(id: string, name: string): Promise<void> {
        await this.http.sendJSON('PATCH', `/graph/v1.0/groups/${encodeURIComponent(id)}`, {displayName: name});
    }

    protected toBody({enabled, language, login, mail, name, password}: OpenCloudPersonClientUserOptionInterface): object {
        return {
            accountEnabled:           enabled,
            displayName:              name,
            mail,
            onPremisesSamAccountName: login,
            passwordProfile:          password === undefined ? undefined : {password},
            preferredLanguage:        language,
        };
    }

    protected toSearch(query?: string): Record<string, string> {
        return query === undefined || query === '' ? {} : {$search: `"${query.replaceAll('"', '')}"`};
    }

    async updateUser(id: string, options: OpenCloudPersonClientUserOptionInterface): Promise<UserInterface> {
        await this.http.sendJSON('PATCH', `/graph/v1.0/users/${encodeURIComponent(id)}`, this.toBody(options));

        return this.getUser(id);
    }
}
