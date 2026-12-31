import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';

export default class OpenCloudExceptionAPIUnauthenticated extends OpenCloudExceptionAPI {
    public static readonly identifier: number = 401;
}
