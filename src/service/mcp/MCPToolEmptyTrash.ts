import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolEmptyTrash extends MCPTool {
    get description(): string {
        return 'Delete everything in the trash of a space for good. This cannot be undone';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.TRASH;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().min(1).describe('Name or ID of the space'),
        };
    }

    get name(): string {
        return 'empty_trash';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Empty trash';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.trash.empty(await this.getSpace(args));
    }
}
