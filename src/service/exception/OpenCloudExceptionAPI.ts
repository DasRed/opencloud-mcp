import OpenCloudException from '@/service/exception/OpenCloudException';

export default class OpenCloudExceptionAPI extends OpenCloudException {
    public readonly data: unknown;
    public static readonly identifier: number = 0;
    public readonly status: number;

    constructor(message: string, status: number, data: unknown) {
        super(message);

        this.data   = data;
        this.status = status;
    }
}
