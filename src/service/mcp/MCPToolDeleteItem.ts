import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDeleteItem extends MCPTool {
    get description(): string {
        return 'Delete a file or folder. It goes into the trash of the space and can be restored with restore_from_trash';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
        };
    }

    get name(): string {
        return 'delete_item';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Delete file or folder';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.item.delete(await this.getSpace(args), args.path as string);
    }
}
