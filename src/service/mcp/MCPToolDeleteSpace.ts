import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDeleteSpace extends MCPTool {
    get description(): string {
        return 'Delete a disabled project space with all its content for good. This cannot be undone';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SPACES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().min(1).describe('Name or ID of the space'),
        };
    }

    get name(): string {
        return 'delete_space';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Delete space';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.space.delete(await this.getSpace(args));
    }
}
