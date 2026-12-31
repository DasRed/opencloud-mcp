import type GraphListInterface from '@/model/api/GraphListInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import type OpenCloudItemClient from '@/service/OpenCloudItemClient';
import PathCleaner from '@/service/PathCleaner';

const PATH = '/graph/v1.0/extensions/org.libregraph/tags';

export default class OpenCloudTagClient {
    protected readonly http: OpenCloudHTTPClient;
    protected readonly item: OpenCloudItemClient;

    constructor(http: OpenCloudHTTPClient, item: OpenCloudItemClient) {
        this.http = http;
        this.item = item;
    }

    async add(space: SpaceInterface, path: string, tags: string[]): Promise<string[]> {
        const {current, id} = await this.getCurrent(space, path);
        const missing       = this.clean(tags).filter((tag) => current.includes(tag) === false);

        // OpenCloud refuses tags the item has already
        if (missing.length > 0) {
            await this.http.sendJSON('PUT', PATH, {resourceId: id, tags: missing});
        }

        return [...current, ...missing].sort();
    }

    protected clean(tags: string[]): string[] {
        return [...new Set(tags.map((tag) => {
            // OpenCloud stores the tags of an item as one comma separated text
            if (tag.includes(',') || tag.trim() === '') {
                throw new OpenCloudExceptionInvalidInput(`"${tag}" is not a valid tag, tags are not empty and have no comma`);
            }

            return tag.trim();
        }))];
    }

    protected async getCurrent(space: SpaceInterface, path: string): Promise<{current: string[]; id: string}> {
        const item = await this.item.getRaw(space, PathCleaner.required(path));

        return {current: item['@libre.graph.tags'] ?? [], id: item.id ?? ''};
    }

    async getTags(): Promise<string[]> {
        const list = await this.http.getJSON<GraphListInterface<string>>(PATH);

        return (list.value ?? []).sort();
    }

    async remove(space: SpaceInterface, path: string, tags: string[]): Promise<string[]> {
        const {current, id} = await this.getCurrent(space, path);
        const present       = this.clean(tags).filter((tag) => current.includes(tag));

        if (present.length > 0) {
            await this.http.sendJSON('DELETE', PATH, {resourceId: id, tags: present});
        }

        return current.filter((tag) => present.includes(tag) === false).sort();
    }
}
