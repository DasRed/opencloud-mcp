import OpenCloudExceptionAPI from '@/service/exception/OpenCloudExceptionAPI';
import OpenCloudExceptionAPIAccessDenied from '@/service/exception/OpenCloudExceptionAPIAccessDenied';
import OpenCloudExceptionAPIConflict from '@/service/exception/OpenCloudExceptionAPIConflict';
import OpenCloudExceptionAPIInvalidArgument from '@/service/exception/OpenCloudExceptionAPIInvalidArgument';
import OpenCloudExceptionAPINotFound from '@/service/exception/OpenCloudExceptionAPINotFound';
import OpenCloudExceptionAPIPreconditionFailed from '@/service/exception/OpenCloudExceptionAPIPreconditionFailed';
import OpenCloudExceptionAPIUnauthenticated from '@/service/exception/OpenCloudExceptionAPIUnauthenticated';

interface OpenCloudExceptionAPIFactoryCreateOptionInterface {
    body: string;
    method: string;
    path: string;
    status: number;
}

const EXCEPTIONS = [
    OpenCloudExceptionAPIAccessDenied,
    OpenCloudExceptionAPIConflict,
    OpenCloudExceptionAPIInvalidArgument,
    OpenCloudExceptionAPINotFound,
    OpenCloudExceptionAPIPreconditionFailed,
    OpenCloudExceptionAPIUnauthenticated,
];

export default class OpenCloudExceptionAPIFactory {
    static create({body, method, path, status}: OpenCloudExceptionAPIFactoryCreateOptionInterface): OpenCloudExceptionAPI {
        const data      = OpenCloudExceptionAPIFactory.parse(body);
        const detail    = OpenCloudExceptionAPIFactory.getMessage(data);
        const Exception = EXCEPTIONS.find((exception) => exception.identifier === status) ?? OpenCloudExceptionAPI;

        if (status === OpenCloudExceptionAPIUnauthenticated.identifier) {
            return new Exception('OpenCloud refused the sign-in. App tokens always expire: create a new one and check the user name', status, data);
        }

        return new Exception(`OpenCloud ${method} ${path} failed with HTTP ${status}${detail !== '' ? `: ${detail}` : ''}`, status, data);
    }

    protected static getMessage(data: unknown): string {
        if (typeof data === 'string') {
            // WebDAV errors are XML with the reason in <s:message>
            return (/<s:message>([^<]*)<\/s:message>/.exec(data)?.[1] ?? '').trim();
        }

        // LibreGraph nests the message in "error", the app provider does not
        const {error, message} = data as {error?: {message?: string}; message?: string};

        return (error?.message ?? message ?? '').trim();
    }

    protected static parse(body: string): unknown {
        try {
            return (JSON.parse(body) as unknown) ?? '';
        }
        catch {
            return body;
        }
    }
}
