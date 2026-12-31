import type FileContentInterface from '@/model/FileContentInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import type VersionInterface from '@/model/VersionInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import MultistatusParser from '@/service/MultistatusParser';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import type OpenCloudItemClient from '@/service/OpenCloudItemClient';
import PathCleaner from '@/service/PathCleaner';

export default class OpenCloudVersionClient {
    protected readonly http: OpenCloudHTTPClient;
    protected readonly item: OpenCloudItemClient;

    constructor(http: OpenCloudHTTPClient, item: OpenCloudItemClient) {
        this.http = http;
        this.item = item;
    }

    async getVersions(space: SpaceInterface, path: string): Promise<VersionInterface[]> {
        const {url}    = await this.resolve(space, path);
        const response = await this.http.request('PROPFIND', url, {headers: {depth: '1'}});

        return MultistatusParser.parse(await response.text())
                                .filter(({href}) => /\/v\/[^/]+$/.test(href))
                                .map(({href, properties}) => ({
                                    key:     PathCleaner.name(href),
                                    size:    Number(properties.getcontentlength ?? 0),
                                    written: typeof properties.getlastmodified === 'string' ? new Date(properties.getlastmodified).toISOString() : undefined,
                                }))
                                .sort((a, b) => (b.written ?? '').localeCompare(a.written ?? ''));
    }

    async read(space: SpaceInterface, path: string, key: string, limit: number): Promise<FileContentInterface> {
        const {mimeType, url} = await this.resolve(space, path);
        const response        = await this.http.request('GET', `${url}/${encodeURIComponent(key)}`);

        return {data: await this.http.readBody(response, path, limit), mimeType};
    }

    protected async resolve(space: SpaceInterface, path: string): Promise<{mimeType: string; url: string}> {
        const item = await this.item.getRaw(space, PathCleaner.required(path));
        if (item.folder !== undefined) {
            throw new OpenCloudExceptionInvalidInput(`"${path}" is a folder, only files have versions`);
        }

        return {mimeType: item.file?.mimeType ?? 'application/octet-stream', url: `/dav/meta/${encodeURIComponent(item.id ?? '')}/v`};
    }

    async restore(space: SpaceInterface, path: string, key: string): Promise<void> {
        const {url} = await this.resolve(space, path);

        await this.http.request('COPY', `${url}/${encodeURIComponent(key)}`, {
            headers: {destination: `${this.http.url}/dav/spaces/${encodeURIComponent(space.id)}/${PathCleaner.encode(PathCleaner.required(path))}`},
        });
    }
}
