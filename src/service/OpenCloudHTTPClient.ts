import OpenCloudException from '@/service/exception/OpenCloudException';
import OpenCloudExceptionAPIFactory from '@/service/exception/OpenCloudExceptionAPIFactory';
import OpenCloudExceptionConnection from '@/service/exception/OpenCloudExceptionConnection';
import OpenCloudExceptionTimeout from '@/service/exception/OpenCloudExceptionTimeout';
import OpenCloudExceptionTooLarge from '@/service/exception/OpenCloudExceptionTooLarge';

interface OpenCloudHTTPClientConstructorOptionInterface {
    appToken: string;
    timeout?: number;
    url: string;
    username: string;
}

interface OpenCloudHTTPClientRequestOptionInterface {
    body?: Uint8Array<ArrayBuffer> | string;
    headers?: Record<string, string>;
    query?: Record<string, string>;
}

export default class OpenCloudHTTPClient {
    protected readonly authorization: string;
    protected readonly timeout: number;
    readonly url: string;
    readonly username: string;

    constructor({appToken, timeout = 60000, url, username}: OpenCloudHTTPClientConstructorOptionInterface) {
        this.authorization = `Basic ${Buffer.from(`${username}:${appToken}`, 'utf8').toString('base64')}`;
        this.timeout       = timeout;
        this.url           = url.replace(/\/+$/, '');
        this.username      = username;
    }

    protected convertError(error: unknown, path: string): OpenCloudException {
        if (error instanceof OpenCloudException) {
            return error;
        }
        if (error instanceof Error && error.name === 'TimeoutError') {
            return new OpenCloudExceptionTimeout(path, this.timeout);
        }

        return new OpenCloudExceptionConnection(this.url, error instanceof Error ? error : new Error(String(error)));
    }

    async getJSON<T>(path: string, query: Record<string, string> = {}): Promise<T> {
        return this.sendJSON<T>('GET', path, undefined, {}, query);
    }

    /** reads a body but gives up as soon as it is larger than limit */
    async readBody(response: Response, name: string, limit: number): Promise<Buffer> {
        const chunks: Uint8Array[] = [];
        let size                   = 0;

        try {
            for await (const chunk of response.body ?? []) {
                size += chunk.length;
                if (size > limit) {
                    throw new OpenCloudExceptionTooLarge(name, limit);
                }

                chunks.push(chunk);
            }
        }
        catch (error) {
            throw this.convertError(error, name);
        }

        return Buffer.concat(chunks);
    }

    async request(method: string, path: string, {body, headers = {}, query = {}}: OpenCloudHTTPClientRequestOptionInterface = {}): Promise<Response> {
        const search = new URLSearchParams(query).toString();

        try {
            const response = await fetch(`${this.url}${path}${search !== '' ? `?${search}` : ''}`, {
                body,
                cache:    'no-cache',
                headers:  {...headers, authorization: this.authorization},
                method,
                // the credentials must never follow a redirect to another host
                redirect: 'manual',
                signal:   AbortSignal.timeout(this.timeout),
            });

            if (response.status >= 300) {
                throw OpenCloudExceptionAPIFactory.create({body: await response.text(), method, path: decodeURIComponent(path), status: response.status});
            }

            return response;
        }
        catch (error) {
            throw this.convertError(error, path);
        }
    }

    async sendJSON<T>(method: string, path: string, body?: unknown, headers: Record<string, string> = {}, query: Record<string, string> = {}): Promise<T> {
        const response = await this.request(method, path, {
            body:    body === undefined ? undefined : JSON.stringify(body),
            headers: body === undefined ? headers : {...headers, 'content-type': 'application/json'},
            query,
        });

        try {
            const text = await response.text();

            return (text === '' ? null : JSON.parse(text)) as T;
        }
        catch (error) {
            throw this.convertError(error, path);
        }
    }
}
