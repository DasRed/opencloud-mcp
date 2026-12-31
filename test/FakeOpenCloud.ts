import {createServer, type IncomingMessage, type Server, type ServerResponse} from 'node:http';
import type {AddressInfo} from 'node:net';

type FakeOpenCloudHandlerType = (request: FakeOpenCloudRequestInterface, response: ServerResponse) => void;

interface FakeOpenCloudRequestInterface {
    body: Buffer;
    headers: IncomingMessage['headers'];
    method: string;
    url: string;
}

// A small HTTP server that plays OpenCloud, so the wire format of the clients is tested for real.
export default class FakeOpenCloud {
    protected readonly handlers: Map<string, FakeOpenCloudHandlerType> = new Map();
    readonly requests: FakeOpenCloudRequestInterface[]                 = [];
    protected readonly server: Server;

    get url(): string {
        return `http://127.0.0.1:${(this.server.address() as AddressInfo).port}`;
    }

    constructor() {
        this.server = createServer((request, response) => {
            const chunks: Buffer[] = [];
            request.on('data', (chunk: Buffer) => chunks.push(chunk));
            request.on('end', () => {
                const entry = {body: Buffer.concat(chunks), headers: request.headers, method: request.method ?? '', url: request.url ?? ''};
                this.requests.push(entry);

                const path    = decodeURIComponent(entry.url.split('?')[0]!);
                const handler = this.handlers.get(`${entry.method} ${path}`);
                if (handler === undefined) {
                    response.writeHead(404, {'content-type': 'application/json'}).end(JSON.stringify({error: {code: 'itemNotFound', message: 'item not found'}}));
                    return;
                }

                handler(entry, response);
            });
        });
    }

    async close(): Promise<void> {
        this.server.closeAllConnections();
        await new Promise<void>((resolve) => this.server.close(() => resolve()));
    }

    json(route: string, data: unknown, status: number = 200): this {
        return this.on(route, (_request, response) => {
            response.writeHead(status, {'content-type': 'application/json'}).end(JSON.stringify(data));
        });
    }

    on(route: string, handler: FakeOpenCloudHandlerType): this {
        this.handlers.set(route, handler);

        return this;
    }

    async start(): Promise<this> {
        await new Promise<void>((resolve) => this.server.listen(0, '127.0.0.1', () => resolve()));

        return this;
    }
}
