import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';

export default class OpenCloudExceptionAPINotFound extends OpenCloudExceptionAPI {
    public static readonly identifier: number = 404;
}
