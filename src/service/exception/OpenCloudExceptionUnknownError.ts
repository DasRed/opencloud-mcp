import OpenCloudException from '@/service/exception/OpenCloudException';

export default class OpenCloudExceptionUnknownError extends OpenCloudException {
    public readonly error: Error;

    constructor(error: Error) {
        super(error.message);

        this.error = error;
    }
}
