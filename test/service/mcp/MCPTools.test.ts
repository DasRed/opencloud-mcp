import mcpServerFactory from '@/lib/mcpServerFactory';
import openCloudAPIClient from '@/lib/openCloudAPIClient';
import type MCPServerFactory from '@/service/mcp/MCPServerFactory';
import type MCPTool from '@/service/mcp/MCPTool';
import MCPToolEditFile from '@/service/mcp/MCPToolEditFile';
import MCPToolPreviewImage from '@/service/mcp/MCPToolPreviewImage';
import MCPToolSearch from '@/service/mcp/MCPToolSearch';
import type OpenCloudAPIClient from '@/service/OpenCloudAPIClient';
import assert from 'node:assert/strict';
import {afterEach, describe, it, vi} from 'vitest';
import {z} from 'zod';

const SPACE = {id: 's$1', name: 'Marco', type: 'personal'};
// every tool, also the ones the filter removes
const TOOLS = (mcpServerFactory as unknown as {tools: MCPTool[]} & MCPServerFactory).tools;

function edit(content: Buffer): {client: OpenCloudAPIClient; write: ReturnType<typeof vi.fn>} {
    const write  = vi.fn().mockResolvedValue({path: 'a.txt'});
    const client = {item: {read: vi.fn().mockResolvedValue({data: content, mimeType: 'text/plain'}), write}, space: {find: vi.fn().mockResolvedValue(SPACE)}};

    return {client: client as unknown as OpenCloudAPIClient, write};
}

describe('MCP tools', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('have unique names in snake case', () => {
        const names = TOOLS.map((tool) => tool.name);

        assert.equal(new Set(names).size, names.length);
        assert.equal(names.every((name) => /^[a-z]+(_[a-z]+)*$/.test(name)), true);
    });

    it.each(TOOLS.map((tool) => [tool.name, tool] as const))('%s is described and consistent', (_name, tool) => {
        const schema = z.toJSONSchema(z.object(tool.inputSchema), {io: 'input'}) as {properties?: Record<string, {description?: string}>};

        assert.ok(tool.description.length > 10);
        assert.ok(tool.title.length > 3);
        assert.equal(tool.readOnly && tool.destructive, false);
        assert.equal(Object.values(schema.properties ?? {}).every((property) => (property.description ?? '') !== ''), true);
    });

    it('marks everything that deletes for good as destructive', () => {
        const tools = TOOLS.filter((tool) => /^(delete|empty|remove_permission|disable)/.test(tool.name));

        assert.equal(tools.length, 8);
        assert.equal(tools.every((tool) => tool.destructive), true);
    });

    it('returns errors as a result', async () => {
        vi.spyOn(openCloudAPIClient.space, 'find').mockRejectedValue(new Error('boom'));

        assert.deepEqual(await TOOLS.find((tool) => tool.name === 'get_space')?.call({}), {content: [{text: 'Error: boom', type: 'text'}], isError: true});
    });

    it('edit_file replaces literally and only what is unique', async () => {
        const single = edit(Buffer.from('a $x b'));
        await new MCPToolEditFile(single.client).call({new_text: '$& $1', old_text: '$x', path: 'a.txt', replace_all: false});
        assert.equal(String(single.write.mock.calls[0]?.[1].data), 'a $& $1 b');

        const twice = edit(Buffer.from('a a'));
        assert.equal((await new MCPToolEditFile(twice.client).call({new_text: 'b', old_text: 'a', path: 'a.txt', replace_all: false})).isError, true);
        assert.equal(twice.write.mock.calls.length, 0);

        const binary = edit(Buffer.from([0x61, 0xFF]));
        assert.equal((await new MCPToolEditFile(binary.client).call({new_text: 'b', old_text: 'a', path: 'a.txt', replace_all: false})).isError, true);
        assert.equal(binary.write.mock.calls.length, 0);
    });

    it('preview_image returns an image', async () => {
        const client = {item: {preview: vi.fn().mockResolvedValue({data: Buffer.from('png'), mimeType: 'image/png'})}, space: {find: vi.fn().mockResolvedValue(SPACE)}};

        assert.deepEqual(await new MCPToolPreviewImage(client as unknown as OpenCloudAPIClient).call({path: 'a.png', size: 100}), {content: [{data: 'cG5n', mimeType: 'image/png', type: 'image'}]});
    });

    it('search refuses an empty search but allows aggregations alone', async () => {
        const search = vi.fn().mockResolvedValue({hits: [], more: false, total: 0});
        const tool   = new MCPToolSearch({search: {search}, space: {getSpaces: vi.fn().mockResolvedValue([])}} as unknown as OpenCloudAPIClient);

        assert.equal((await tool.call({favorites: false})).isError, true);
        await tool.call({aggregations: [{field: 'mimeType'}], favorites: false});
        assert.equal(search.mock.calls[0]?.[0].kql, 'mediatype:file');
    });
});
