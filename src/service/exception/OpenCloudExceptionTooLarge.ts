import OpenCloudException from '@/service/exception/OpenCloudException';

export default class OpenCloudExceptionTooLarge extends OpenCloudException {
    public readonly limit: number;

    constructor(name: string, limit: number) {
        super(`${name} is larger than the limit of ${limit} bytes`);

        this.limit = limit;
    }
}
