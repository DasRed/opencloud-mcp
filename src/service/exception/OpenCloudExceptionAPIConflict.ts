import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';

export default class OpenCloudExceptionAPIConflict extends OpenCloudExceptionAPI {
    public static readonly identifier: number = 409;
}
