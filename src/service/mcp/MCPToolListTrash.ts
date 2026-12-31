import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolListTrash extends MCPTool {
    get description(): string {
        return 'List deleted files and folders of a space, newest first, with the key for restoring them';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.TRASH;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            limit: z.number().int().min(1).max(5000).default(200).describe('Maximum number of entries'),
        };
    }

    get name(): string {
        return 'list_trash';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List trash';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const items = await this.client.trash.getItems(await this.getSpace(args));

        return {items: items.slice(0, args.limit as number), total: items.length};
    }
}
