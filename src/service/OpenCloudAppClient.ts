import type AppListInterface from '@/model/api/AppListInterface';
import type AppInterface from '@/model/AppInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import type OpenCloudItemClient from '@/service/OpenCloudItemClient';
import PathCleaner from '@/service/PathCleaner';

export default class OpenCloudAppClient {
    protected readonly http: OpenCloudHTTPClient;
    protected readonly item: OpenCloudItemClient;

    constructor(http: OpenCloudHTTPClient, item: OpenCloudItemClient) {
        this.http = http;
        this.item = item;
    }

    async createDocument(space: SpaceInterface, path: string): Promise<void> {
        const clean     = PathCleaner.required(path);
        const extension = PathCleaner.extension(clean);
        const creatable = [...new Set((await this.getApps()).flatMap((app) => app.creates))];
        if (creatable.includes(extension) === false) {
            throw new OpenCloudExceptionInvalidInput(`No app creates documents of the type "${extension}", possible are: ${creatable.length > 0 ? creatable.join(', ') : 'none'}`);
        }

        await this.item.createFolder(space, PathCleaner.parent(clean));
        const folder = await this.item.getRaw(space, PathCleaner.parent(clean));

        await this.http.sendJSON('POST', '/app/new', undefined, {}, {filename: PathCleaner.name(clean), parent_container_id: folder.id ?? ''});
    }

    async getApps(): Promise<AppInterface[]> {
        const list                            = await this.http.getJSON<AppListInterface>('/app/list');
        const apps: Map<string, AppInterface> = new Map();

        for (const type of list['mime-types'] ?? []) {
            for (const provider of type.app_providers ?? []) {
                const app = apps.get(provider.name) ?? {creates: [], description: provider.description, name: provider.name, types: []};
                apps.set(provider.name, app);

                if (type.ext !== undefined && type.ext !== '') {
                    app.types.push(type.ext);
                    if (type.allow_creation === true) {
                        app.creates.push(type.ext);
                    }
                }
            }
        }

        return [...apps.values()];
    }

    async openInApp(space: SpaceInterface, path: string, app?: string): Promise<string> {
        const item   = await this.item.getRaw(space, PathCleaner.required(path));
        const answer = await this.http.sendJSON<{uri?: string} | null>('POST', '/app/open-with-web', undefined, {}, {
            file_id: item.id ?? '',
            ...(app === undefined ? {} : {app_name: app}),
        });

        return answer?.uri ?? '';
    }
}
