import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';

export default class OpenCloudExceptionAPIAccessDenied extends OpenCloudExceptionAPI {
    public static readonly identifier: number = 403;
}
