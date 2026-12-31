import OpenCloudException from '@/service/exception/OpenCloudException';
import OpenCloudExceptionUnknown from '@/service/exception/OpenCloudExceptionUnknown';
import OpenCloudExceptionUnknownError from '@/service/exception/OpenCloudExceptionUnknownError';

export default class OpenCloudExceptionConverter {
    static convert(error: unknown): OpenCloudException {
        if (error instanceof OpenCloudException) {
            return error;
        }
        if (error instanceof Error) {
            return new OpenCloudExceptionUnknownError(error);
        }

        return new OpenCloudExceptionUnknown(error);
    }
}
