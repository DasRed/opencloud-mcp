import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolGetItem extends MCPTool {
    get description(): string {
        return 'Get everything OpenCloud knows about a file or folder: ID, size, type, tags, favorite, how it is shared, what the user may do with it, photo and audio details and the link to it in the web UI. Pass either path or id';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().default('').describe('Path inside the space, empty for the space itself'),
            id:    z.string().optional().describe('ID of the file or folder instead of space and path'),
        };
    }

    get name(): string {
        return 'get_item';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Get file or folder';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        if (args.id !== undefined) {
            return this.client.item.getById(args.id as string);
        }

        return this.client.item.get(await this.getSpace(args), args.path as string);
    }
}
