import OpenCloudException from '@/service/exception/OpenCloudException';

export default class OpenCloudExceptionTimeout extends OpenCloudException {
    public readonly path: string;
    public readonly timeout: number;

    constructor(path: string, timeout: number) {
        super(`OpenCloud ${path} did not answer within ${timeout} ms`);

        this.path    = path;
        this.timeout = timeout;
    }
}
