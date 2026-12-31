import FakeOpenCloud from '../FakeOpenCloud';
import OpenCloudExceptionAPIAccessDenied from '@/service/exception/OpenCloudExceptionAPIAccessDenied';
import OpenCloudExceptionAPIUnauthenticated from '@/service/exception/OpenCloudExceptionAPIUnauthenticated';
import OpenCloudExceptionConnection from '@/service/exception/OpenCloudExceptionConnection';
import OpenCloudExceptionTimeout from '@/service/exception/OpenCloudExceptionTimeout';
import OpenCloudExceptionTooLarge from '@/service/exception/OpenCloudExceptionTooLarge';
import OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import assert from 'node:assert/strict';
import {afterAll, beforeAll, describe, it} from 'vitest';

describe('OpenCloudHTTPClient', () => {
    const fake = new FakeOpenCloud();
    let client: OpenCloudHTTPClient;

    beforeAll(async () => {
        await fake.start();
        client = new OpenCloudHTTPClient({appToken: 'töken with spaces', timeout: 300, url: `${fake.url}/`, username: 'claude'});
    });

    afterAll(async () => {
        await fake.close();
    });

    it('signs in with the app token', async () => {
        fake.json('GET /ok', {value: 1});

        assert.deepEqual(await client.getJSON('/ok', {$expand: 'a,b'}), {value: 1});
        assert.equal(fake.requests.at(-1)?.headers.authorization, `Basic ${Buffer.from('claude:töken with spaces').toString('base64')}`);
        assert.equal(fake.requests.at(-1)?.url, '/ok?%24expand=a%2Cb');
    });

    it('returns null for empty answers', async () => {
        fake.on('DELETE /empty', (_request, response) => response.writeHead(204).end());

        assert.equal(await client.sendJSON('DELETE', '/empty'), null);
    });

    it('explains a refused token without showing it', async () => {
        fake.json('GET /401', {}, 401);

        await assert.rejects(client.getJSON('/401'), (error: Error) => error instanceof OpenCloudExceptionAPIUnauthenticated && /App tokens always expire/.test(error.message) && error.message.includes('töken') === false);
    });

    it('takes the reason from JSON and WebDAV errors', async () => {
        fake.json('GET /graph', {error: {message: 'no way'}}, 403);
        fake.on('GET /dav', (_request, response) => response.writeHead(400).end('<d:error><s:message>bad path</s:message></d:error>'));

        await assert.rejects(client.getJSON('/graph'), (error: Error) => error instanceof OpenCloudExceptionAPIAccessDenied && error.message.endsWith('HTTP 403: no way'));
        await assert.rejects(client.getJSON('/dav'), /HTTP 400: bad path/);
    });

    it('never follows a redirect', async () => {
        fake.on('GET /redirect', (_request, response) => response.writeHead(302, {location: `${fake.url}/ok`}).end());
        const before = fake.requests.length;

        await assert.rejects(client.getJSON('/redirect'), /HTTP 302/);
        assert.equal(fake.requests.length, before + 1);
    });

    it('stops reading at the limit', async () => {
        fake.on('GET /big', (_request, response) => response.writeHead(200).end(Buffer.alloc(100)));

        assert.equal((await client.readBody(await client.request('GET', '/big'), 'big', 100)).length, 100);
        await assert.rejects(client.readBody(await client.request('GET', '/big'), 'big', 99), OpenCloudExceptionTooLarge);
    });

    it('reports timeouts and unreachable servers', async () => {
        fake.on('GET /slow', () => undefined);

        await assert.rejects(client.getJSON('/slow'), OpenCloudExceptionTimeout);
        await assert.rejects(new OpenCloudHTTPClient({appToken: 'x', url: 'http://127.0.0.1:1', username: 'x'}).getJSON('/'), OpenCloudExceptionConnection);
    });
});
