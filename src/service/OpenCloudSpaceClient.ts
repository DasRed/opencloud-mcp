import type GraphDriveInterface from '@/model/api/GraphDriveInterface';
import type GraphDriveItemInterface from '@/model/api/GraphDriveItemInterface';
import type GraphListInterface from '@/model/api/GraphListInterface';
import type SpaceDetailInterface from '@/model/SpaceDetailInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import type SpaceUpdateInterface from '@/model/SpaceUpdateInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import PathCleaner from '@/service/PathCleaner';

export default class OpenCloudSpaceClient {
    protected readonly http: OpenCloudHTTPClient;

    constructor(http: OpenCloudHTTPClient) {
        this.http = http;
    }

    static toSpace(drive: GraphDriveInterface): SpaceInterface {
        return {
            description: drive.description === '' ? undefined : drive.description,
            disabled:    drive.root?.deleted?.state === 'trashed' ? true : undefined,
            id:          drive.id ?? '',
            name:        drive.name ?? '',
            owner:       drive.owner?.user?.displayName === '' ? undefined : drive.owner?.user?.displayName,
            type:        drive.driveType ?? '',
        };
    }

    async create(name: string, description?: string, quota?: number): Promise<SpaceDetailInterface> {
        const drive = await this.http.sendJSON<GraphDriveInterface>('POST', '/graph/v1.0/drives', {
            description,
            driveType: 'project',
            name,
            quota:     quota === undefined ? undefined : {total: quota},
        });

        return this.toDetail(drive);
    }

    async delete(space: SpaceInterface): Promise<void> {
        if (space.disabled !== true) {
            throw new OpenCloudExceptionInvalidInput(`The space "${space.name}" is not disabled, call disable_space first`);
        }

        await this.http.sendJSON('DELETE', this.path(space), undefined, {purge: 'T'});
    }

    async disable(space: SpaceInterface): Promise<void> {
        await this.http.sendJSON('DELETE', this.path(space));
    }

    /** finds a space by its ID or name; without a reference it is the personal space of the user */
    async find(reference?: string): Promise<SpaceInterface> {
        const spaces = await this.getSpaces();

        if (reference === undefined || reference.trim() === '') {
            const personal = spaces.find((space) => space.type === 'personal');
            if (personal === undefined) {
                throw new OpenCloudExceptionInvalidInput('This user has no personal space, pass the space');
            }

            return personal;
        }

        const wanted = reference.trim();
        const byId   = spaces.find((space) => space.id === wanted);
        if (byId !== undefined) {
            return byId;
        }

        const byName = spaces.filter((space) => space.name.toLowerCase() === wanted.toLowerCase());
        if (byName.length > 1) {
            throw new OpenCloudExceptionInvalidInput(`${byName.length} spaces are named "${wanted}", pass one of these IDs: ${byName.map((space) => space.id).join(', ')}`);
        }
        if (byName[0] === undefined) {
            throw new OpenCloudExceptionInvalidInput(`There is no space "${wanted}", list_spaces shows the available ones`);
        }

        return byName[0];
    }

    async get(space: SpaceInterface): Promise<SpaceDetailInterface> {
        return this.toDetail(await this.http.getJSON<GraphDriveInterface>(this.path(space)));
    }

    /** every space of the instance, only for users who may manage spaces */
    async getAllSpaces(): Promise<SpaceDetailInterface[]> {
        const list = await this.http.getJSON<GraphListInterface<GraphDriveInterface>>('/graph/v1.0/drives');

        return (list.value ?? []).map((drive) => this.toDetail(drive));
    }

    async getSpaces(): Promise<SpaceInterface[]> {
        const list = await this.http.getJSON<GraphListInterface<GraphDriveInterface>>('/graph/v1.0/me/drives');

        return (list.value ?? []).map((drive) => OpenCloudSpaceClient.toSpace(drive));
    }

    protected path(space: SpaceInterface): string {
        return `/graph/v1.0/drives/${encodeURIComponent(space.id)}`;
    }

    async restore(space: SpaceInterface): Promise<void> {
        // OpenCloud answers the restore of an enabled space with HTTP 500
        if (space.disabled !== true) {
            return;
        }

        await this.http.sendJSON('PATCH', this.path(space), {}, {restore: 'T'});
    }

    protected toDetail(drive: GraphDriveInterface): SpaceDetailInterface {
        const special = (name: string): string | undefined => {
            const item = drive.special?.find((entry) => entry.specialFolder?.name === name);

            return item === undefined ? undefined : PathCleaner.join(item.parentReference?.path ?? '', item.name ?? '');
        };

        return {
            ...OpenCloudSpaceClient.toSpace(drive),
            image:  special('image'),
            link:   drive.webUrl,
            quota:  drive.quota === undefined ? undefined : {
                remaining: drive.quota.remaining,
                state:     drive.quota.state,
                total:     drive.quota.total ?? 0,
                used:      drive.quota.used ?? 0,
            },
            readme: special('readme'),
        };
    }

    async update(space: SpaceInterface, {description, image, name, quota, readme}: SpaceUpdateInterface): Promise<SpaceDetailInterface> {
        const special: object[] = [];

        for (const [folder, path] of Object.entries({image, readme})) {
            if (path !== undefined) {
                const item = await this.http.getJSON<GraphDriveItemInterface>(`${this.path(space)}/root:/${PathCleaner.encode(PathCleaner.required(path))}`);

                special.push({id: item.id, specialFolder: {name: folder}});
            }
        }

        const drive = await this.http.sendJSON<GraphDriveInterface>('PATCH', this.path(space), {
            description,
            name,
            quota:   quota === undefined ? undefined : {total: quota},
            special: special.length === 0 ? undefined : special,
        });

        return this.toDetail(drive);
    }
}
