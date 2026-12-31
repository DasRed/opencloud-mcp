import type SpaceInterface from '@/model/SpaceInterface';
import type TrashItemInterface from '@/model/TrashItemInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import MultistatusParser from '@/service/MultistatusParser';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import type OpenCloudItemClient from '@/service/OpenCloudItemClient';
import PathCleaner from '@/service/PathCleaner';

const PROPFIND = '<?xml version="1.0" encoding="utf-8"?><d:propfind xmlns:d="DAV:" xmlns:oc="http://owncloud.org/ns"><d:prop>'
    + '<oc:trashbin-original-location/><oc:trashbin-delete-timestamp/><d:getcontentlength/><d:resourcetype/></d:prop></d:propfind>';

export default class OpenCloudTrashClient {
    protected readonly http: OpenCloudHTTPClient;
    protected readonly item: OpenCloudItemClient;

    constructor(http: OpenCloudHTTPClient, item: OpenCloudItemClient) {
        this.http = http;
        this.item = item;
    }

    async delete(space: SpaceInterface, key: string): Promise<TrashItemInterface> {
        const item = await this.get(space, key);

        await this.http.request('DELETE', `${this.path(space)}/${encodeURIComponent(item.key)}`);

        return item;
    }

    async empty(space: SpaceInterface): Promise<void> {
        await this.http.request('DELETE', this.path(space));
    }

    async get(space: SpaceInterface, key: string): Promise<TrashItemInterface> {
        const item = (await this.getItems(space)).find((entry) => entry.key === key);
        if (item === undefined) {
            throw new OpenCloudExceptionInvalidInput(`"${key}" is not in the trash of "${space.name}", list_trash shows the keys`);
        }

        return item;
    }

    async getItems(space: SpaceInterface): Promise<TrashItemInterface[]> {
        const response = await this.http.request('PROPFIND', this.path(space), {body: PROPFIND, headers: {'content-type': 'application/xml', depth: '1'}});

        return MultistatusParser.parse(await response.text())
                                .map(({href, properties}) => {
                                    const timestamp = Number(properties['trashbin-delete-timestamp'] ?? 0);

                                    return {
                                        deleted: timestamp > 0 ? new Date(timestamp * 1000).toISOString() : undefined,
                                        folder:  typeof properties.resourcetype === 'object' ? true as const : undefined,
                                        key:     PathCleaner.name(href.replace(/\/$/, '')),
                                        path:    String(properties['trashbin-original-location'] ?? ''),
                                        size:    typeof properties.resourcetype === 'object' ? undefined : Number(properties.getcontentlength ?? 0),
                                        space:   space.name,
                                    };
                                })
                                // the first response is the trash itself
                                .filter((item) => item.path !== '')
                                .sort((a, b) => (b.deleted ?? '').localeCompare(a.deleted ?? ''));
    }

    protected path(space: SpaceInterface): string {
        return `/dav/spaces/trash-bin/${encodeURIComponent(space.id)}`;
    }

    async restore(space: SpaceInterface, key: string, target?: string): Promise<string> {
        const item = await this.get(space, key);
        const path = PathCleaner.required(target ?? item.path);

        // OpenCloud refuses to restore into a folder that does not exist
        await this.item.createFolder(space, PathCleaner.parent(path));
        await this.http.request('MOVE', `${this.path(space)}/${encodeURIComponent(item.key)}`, {
            headers: {
                destination: `${this.http.url}/dav/spaces/${encodeURIComponent(space.id)}/${PathCleaner.encode(path)}`,
                overwrite:   'F',
            },
        });

        return path;
    }
}
