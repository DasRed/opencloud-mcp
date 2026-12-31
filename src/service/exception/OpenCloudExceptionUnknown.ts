import OpenCloudException from '@/service/exception/OpenCloudException';

export default class OpenCloudExceptionUnknown extends OpenCloudException {
    public readonly data: unknown;

    constructor(data: unknown) {
        super(String(data));

        this.data = data;
    }
}
