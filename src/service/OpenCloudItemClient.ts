import type GraphDriveItemInterface from '@/model/api/GraphDriveItemInterface';
import type GraphListInterface from '@/model/api/GraphListInterface';
import type EntryInterface from '@/model/EntryInterface';
import type FileContentInterface from '@/model/FileContentInterface';
import type ItemInterface from '@/model/ItemInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';
import OpenCloudExceptionAPINotFound from '@/service/exception/OpenCloudExceptionAPINotFound';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import PathCleaner from '@/service/PathCleaner';

interface OpenCloudItemClientTransferOptionInterface {
    from: SpaceInterface;
    overwrite: boolean;
    path: string;
    target: string;
    to: SpaceInterface;
}

interface OpenCloudItemClientWriteOptionInterface {
    data: Buffer;
    modified?: string;
    overwrite: boolean;
    path: string;
}

// properties LibreGraph only returns when they are asked for
const DETAILS = {$select: '@libre.graph.permissions.actions.allowedValues,@libre.graph.shareTypes'};

const PREVIEW_LIMIT = 8 * 1024 * 1024;

export default class OpenCloudItemClient {
    protected readonly http: OpenCloudHTTPClient;

    constructor(http: OpenCloudHTTPClient) {
        this.http = http;
    }

    static toItem(item: GraphDriveItemInterface, spaceName?: string): ItemInterface {
        const folder = item.folder !== undefined || item.root !== undefined;

        return {
            audio:       item.audio,
            favorite:    item['@libre.graph.me.following'] === true ? true : undefined,
            folder:      folder ? true : undefined,
            id:          item.id ?? '',
            image:       item.image,
            link:        item.webUrl,
            location:    item.location,
            mimeType:    folder ? undefined : item.file?.mimeType ?? 'application/octet-stream',
            modified:    item.lastModifiedDateTime,
            path:        item.root !== undefined ? '' : PathCleaner.join(item.parentReference?.path ?? '', item.name ?? ''),
            permissions: item['@libre.graph.permissions.actions.allowedValues']?.map((action) => action.replace('libre.graph/driveItem/', '')),
            photo:       item.photo,
            shared:      item['@libre.graph.shareTypes'],
            size:        folder ? undefined : item.size ?? 0,
            space:       item.parentReference?.driveId ?? (item.id ?? '').split('!')[0]!,
            spaceName,
            tags:        item['@libre.graph.tags'],
            video:       item.video,
        };
    }

    async copy(options: OpenCloudItemClientTransferOptionInterface): Promise<void> {
        await this.transfer('COPY', options);
    }

    /** creates the folder with all folders above it, folders that exist already are fine */
    async createFolder(space: SpaceInterface, path: string): Promise<void> {
        let current = '';

        for (const segment of PathCleaner.clean(path).split('/').filter((entry) => entry !== '')) {
            current = PathCleaner.join(current, segment);

            const existing = await this.find(space, current);
            if (existing === null) {
                await this.http.request('MKCOL', this.davPath(space, current));
            }
            else if (existing.folder === undefined) {
                throw new OpenCloudExceptionInvalidInput(`"${current}" is a file, not a folder`);
            }
        }
    }

    protected davPath(space: SpaceInterface, path: string): string {
        return `/dav/spaces/${encodeURIComponent(space.id)}/${PathCleaner.encode(path)}`;
    }

    async delete(space: SpaceInterface, path: string): Promise<void> {
        await this.http.request('DELETE', this.davPath(space, PathCleaner.required(path)));
    }

    async find(space: SpaceInterface, path: string): Promise<GraphDriveItemInterface | null> {
        try {
            return await this.getRaw(space, path);
        }
        catch (error) {
            if (error instanceof OpenCloudExceptionAPINotFound) {
                return null;
            }

            throw error;
        }
    }

    async get(space: SpaceInterface, path: string): Promise<ItemInterface> {
        return OpenCloudItemClient.toItem(await this.getRaw(space, path, DETAILS), space.name);
    }

    async getById(id: string): Promise<ItemInterface> {
        const drive = id.split('!')[0]!;

        return OpenCloudItemClient.toItem(await this.http.getJSON<GraphDriveItemInterface>(`/graph/v1.0/drives/${encodeURIComponent(drive)}/items/${encodeURIComponent(id)}`, DETAILS));
    }

    async getRaw(space: SpaceInterface, path: string, query: Record<string, string> = {}): Promise<GraphDriveItemInterface> {
        const clean = PathCleaner.clean(path);
        const drive = `/graph/v1.0/drives/${encodeURIComponent(space.id)}`;

        return this.http.getJSON<GraphDriveItemInterface>(clean === '' ? `${drive}/items/${encodeURIComponent(space.id)}` : `${drive}/root:/${PathCleaner.encode(clean)}`, query);
    }

    async list(space: SpaceInterface, path: string): Promise<EntryInterface[]> {
        const clean = PathCleaner.clean(path);
        const drive = `/graph/v1.0/drives/${encodeURIComponent(space.id)}`;
        const url   = clean === '' ? `${drive}/items/${encodeURIComponent(space.id)}/children` : `${drive}/root:/${PathCleaner.encode(clean)}:/children`;

        try {
            const list = await this.http.getJSON<GraphListInterface<GraphDriveItemInterface>>(url);

            return (list.value ?? []).map((item) => ({
                folder:   item.folder !== undefined ? true as const : undefined,
                mimeType: item.file?.mimeType,
                modified: item.lastModifiedDateTime,
                path:     PathCleaner.join(clean, item.name ?? ''),
                size:     item.folder !== undefined ? undefined : item.size ?? 0,
            })).sort((a, b) => a.path.localeCompare(b.path));
        }
        catch (error) {
            // OpenCloud answers the children of a file with HTTP 500
            if (error instanceof OpenCloudExceptionAPI && error.status === 500 && (await this.find(space, clean))?.file !== undefined) {
                throw new OpenCloudExceptionInvalidInput(`"${clean}" is a file, not a folder`);
            }

            throw error;
        }
    }

    async move(options: OpenCloudItemClientTransferOptionInterface): Promise<void> {
        if (options.from.id === options.to.id) {
            await this.transfer('MOVE', options);
            return;
        }

        // OpenCloud cannot move between spaces, the original goes into the trash after the copy
        await this.transfer('COPY', options);
        await this.delete(options.from, options.path);
    }

    async preview(space: SpaceInterface, path: string, size: number): Promise<FileContentInterface> {
        const clean = PathCleaner.required(path);

        try {
            const response = await this.http.request('GET', this.davPath(space, clean), {query: {preview: '1', processor: 'fit', scalingup: '0', x: String(size), y: String(size)}});

            return {
                data:     await this.http.readBody(response, clean, PREVIEW_LIMIT),
                mimeType: (response.headers.get('content-type') ?? 'image/jpeg').split(';')[0]!,
            };
        }
        catch (error) {
            // OpenCloud answers with 404 for files it cannot render, too
            if (error instanceof OpenCloudExceptionAPINotFound && await this.find(space, clean) !== null) {
                throw new OpenCloudExceptionInvalidInput(`OpenCloud makes no preview of "${clean}"`);
            }

            throw error;
        }
    }

    async read(space: SpaceInterface, path: string, limit: number): Promise<FileContentInterface> {
        const clean = PathCleaner.required(path);
        const item  = await this.getRaw(space, clean);
        if (item.folder !== undefined) {
            throw new OpenCloudExceptionInvalidInput(`"${clean}" is a folder, not a file`);
        }

        const response = await this.http.request('GET', this.davPath(space, clean));

        return {data: await this.http.readBody(response, clean, limit), mimeType: item.file?.mimeType ?? 'application/octet-stream'};
    }

    async setFavorite(space: SpaceInterface, path: string, favorite: boolean): Promise<void> {
        const item = await this.getRaw(space, PathCleaner.required(path));

        // OpenCloud answers the removal of something that is no favorite with HTTP 500
        if ((item['@libre.graph.me.following'] ?? false) === favorite) {
            return;
        }

        const id = encodeURIComponent(item.id ?? '');
        if (favorite === true) {
            await this.http.sendJSON('POST', `/graph/v1.0/me/drive/items/${id}/follow`);
        }
        else {
            await this.http.sendJSON('DELETE', `/graph/v1.0/me/drive/following/${id}`);
        }
    }

    protected async transfer(method: string, {from, overwrite, path, target, to}: OpenCloudItemClientTransferOptionInterface): Promise<void> {
        const source      = PathCleaner.required(path);
        const destination = PathCleaner.required(target);

        await this.createFolder(to, PathCleaner.parent(destination));
        await this.http.request(method, this.davPath(from, source), {
            headers: {
                depth:       'infinity',
                destination: `${this.http.url}${this.davPath(to, destination)}`,
                overwrite:   overwrite ? 'T' : 'F',
            },
        });
    }

    async write(space: SpaceInterface, {data, modified, overwrite, path}: OpenCloudItemClientWriteOptionInterface): Promise<ItemInterface> {
        const clean    = PathCleaner.required(path);
        const existing = await this.find(space, clean);

        if (existing?.folder !== undefined) {
            throw new OpenCloudExceptionInvalidInput(`"${clean}" is a folder, not a file`);
        }
        // OpenCloud ignores If-None-Match, so this has to be checked beforehand
        if (existing !== null && overwrite === false) {
            throw new OpenCloudExceptionInvalidInput(`"${clean}" exists already, pass overwrite to replace it`);
        }

        await this.createFolder(space, PathCleaner.parent(clean));
        await this.http.request('PUT', this.davPath(space, clean), {
            body:    new Uint8Array(data),
            headers: modified === undefined ? {} : {'x-oc-mtime': String(Math.floor(Date.parse(modified) / 1000))},
        });

        return this.get(space, clean);
    }
}
