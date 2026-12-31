import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';

export default class OpenCloudExceptionAPIPreconditionFailed extends OpenCloudExceptionAPI {
    public static readonly identifier: number = 412;
}
