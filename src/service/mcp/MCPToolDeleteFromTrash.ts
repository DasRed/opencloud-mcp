import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDeleteFromTrash extends MCPTool {
    get description(): string {
        return 'Delete one item from the trash for good. This cannot be undone';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.TRASH;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            key:   z.string().min(1).describe('Key of the item from list_trash'),
        };
    }

    get name(): string {
        return 'delete_from_trash';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Delete from trash';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {deleted: await this.client.trash.delete(await this.getSpace(args), args.key as string)};
    }
}
