import type ToolGroupEnum from '@/enum/ToolGroupEnum';
import type SpaceInterface from '@/model/SpaceInterface';
import OpenCloudExceptionConverter from '@/service/exception/OpenCloudExceptionConverter';
import MCPImage from '@/service/mcp/MCPImage';
import type OpenCloudAPIClient from '@/service/OpenCloudAPIClient';
import type {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import type {CallToolResult} from '@modelcontextprotocol/sdk/types.js';
import type {ZodType} from 'zod';

export default abstract class MCPTool {
    protected readonly client: OpenCloudAPIClient;

    abstract get description(): string;

    /** destructive tools overwrite or delete existing data or take access away */
    get destructive(): boolean {
        return false;
    }

    abstract get group(): ToolGroupEnum;

    abstract get inputSchema(): Record<string, ZodType>;

    abstract get name(): string;

    /** read-only tools never change anything in OpenCloud */
    abstract get readOnly(): boolean;

    abstract get title(): string;

    constructor(client: OpenCloudAPIClient) {
        this.client = client;
    }

    async call(args: Record<string, unknown>): Promise<CallToolResult> {
        try {
            const result = await this.execute(args);
            if (result instanceof MCPImage) {
                return result.toResult();
            }

            return {content: [{text: typeof result === 'string' ? result : JSON.stringify(result ?? {success: true}, null, 2), type: 'text'}]};
        }
        catch (error) {
            return {content: [{text: `Error: ${OpenCloudExceptionConverter.convert(error).message}`, type: 'text'}], isError: true};
        }
    }

    protected abstract execute(args: Record<string, unknown>): Promise<unknown>;

    protected async getSpace(args: Record<string, unknown>): Promise<SpaceInterface> {
        return this.client.space.find(args.space as string | undefined);
    }

    register(server: McpServer): this {
        server.registerTool(
            this.name,
            {
                annotations: {
                    destructiveHint: this.destructive,
                    idempotentHint:  this.readOnly,
                    openWorldHint:   false,
                    readOnlyHint:    this.readOnly,
                    title:           this.title,
                },
                description: this.description,
                inputSchema: this.inputSchema,
                title:       this.title,
            },
            (args: Record<string, unknown>) => this.call(args),
        );

        return this;
    }
}
