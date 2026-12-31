import OpenCloudActivityClient from '@/service/OpenCloudActivityClient';
import OpenCloudAppClient from '@/service/OpenCloudAppClient';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import OpenCloudItemClient from '@/service/OpenCloudItemClient';
import OpenCloudPersonClient from '@/service/OpenCloudPersonClient';
import OpenCloudSearchClient from '@/service/OpenCloudSearchClient';
import OpenCloudShareClient from '@/service/OpenCloudShareClient';
import OpenCloudSpaceClient from '@/service/OpenCloudSpaceClient';
import OpenCloudTagClient from '@/service/OpenCloudTagClient';
import OpenCloudTrashClient from '@/service/OpenCloudTrashClient';
import OpenCloudVersionClient from '@/service/OpenCloudVersionClient';

export default class OpenCloudAPIClient {
    readonly activity: OpenCloudActivityClient;
    readonly app: OpenCloudAppClient;
    readonly item: OpenCloudItemClient;
    /** largest file in bytes that is read, uploaded or downloaded */
    readonly maxFileSize: number;
    readonly person: OpenCloudPersonClient;
    readonly search: OpenCloudSearchClient;
    readonly share: OpenCloudShareClient;
    readonly space: OpenCloudSpaceClient;
    readonly tag: OpenCloudTagClient;
    readonly trash: OpenCloudTrashClient;
    readonly version: OpenCloudVersionClient;

    constructor(http: OpenCloudHTTPClient, maxFileSize: number) {
        this.item        = new OpenCloudItemClient(http);
        this.activity    = new OpenCloudActivityClient(http, this.item);
        this.app         = new OpenCloudAppClient(http, this.item);
        this.maxFileSize = maxFileSize;
        this.person      = new OpenCloudPersonClient(http);
        this.search      = new OpenCloudSearchClient(http);
        this.share       = new OpenCloudShareClient(http, this.item);
        this.space       = new OpenCloudSpaceClient(http);
        this.tag         = new OpenCloudTagClient(http, this.item);
        this.trash       = new OpenCloudTrashClient(http, this.item);
        this.version     = new OpenCloudVersionClient(http, this.item);
    }
}
