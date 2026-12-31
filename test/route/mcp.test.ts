import app from '@/lib/app';
import openCloudAPIClient from '@/lib/openCloudAPIClient';
import route from '@/route/index';
import assert from 'node:assert/strict';
import {afterAll, beforeAll, describe, it, vi} from 'vitest';

const headers = {accept: 'application/json, text/event-stream', authorization: 'Bearer secret', 'content-type': 'application/json'};

async function rpc(method: string, params: object = {}): Promise<{result: Record<string, unknown>}> {
    const response = await app.inject({headers, method: 'POST', payload: {id: 1, jsonrpc: '2.0', method, params}, url: '/mcp'});

    assert.equal(response.statusCode, 200);

    return response.json();
}

describe('route mcp', () => {
    beforeAll(async () => {
        await app.register(route);
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    it('answers the health check without a token', async () => {
        assert.deepEqual((await app.inject({method: 'GET', url: '/healthz'})).json(), {status: 'ok'});
    });

    it('rejects a wrong bearer token', async () => {
        assert.equal((await app.inject({headers: {...headers, authorization: 'Bearer nope'}, method: 'POST', payload: {}, url: '/mcp'})).statusCode, 401);
    });

    it('rejects GET in stateless mode', async () => {
        const response = await app.inject({headers, method: 'GET', url: '/mcp'});

        assert.equal(response.statusCode, 405);
        assert.equal(response.headers.allow, 'POST');
    });

    it('lists only read-only tools and no admin tools by default', async () => {
        const list  = await rpc('tools/list');
        const tools = list.result.tools as {annotations: {readOnlyHint: boolean}; name: string}[];

        assert.equal(tools.length, 24);
        assert.equal(tools.every((tool) => tool.annotations.readOnlyHint), true);
        assert.equal(tools.some((tool) => tool.name === 'list_users'), false);
    });

    it('calls a tool with validated input', async () => {
        vi.spyOn(openCloudAPIClient.space, 'getSpaces').mockResolvedValue([{id: 's$1', name: 'Marco', type: 'personal'}]);

        const good = await rpc('tools/call', {arguments: {}, name: 'list_spaces'});
        const bad  = await rpc('tools/call', {arguments: {depth: 99}, name: 'list_folder'});

        assert.deepEqual(JSON.parse((good.result.content as {text: string}[])[0]!.text), {spaces: [{id: 's$1', name: 'Marco', type: 'personal'}]});
        assert.equal(bad.result.isError, true);
    });

    it('publishes the server instructions', async () => {
        const initialize = await rpc('initialize', {capabilities: {}, clientInfo: {name: 'test', version: '1'}, protocolVersion: '2025-06-18'});

        assert.match(String(initialize.result.instructions), /list_spaces/);
    });
});
