import OpenCloudException from '@/service/exception/OpenCloudException';

export default class OpenCloudExceptionConnection extends OpenCloudException {
    public readonly error: Error;
    public readonly url: string;

    constructor(url: string, error: Error) {
        const cause = error.cause instanceof Error ? error.cause.message : error.message;

        super(`OpenCloud is not reachable at ${url}: ${cause}`);

        this.error = error;
        this.url   = url;
    }
}
