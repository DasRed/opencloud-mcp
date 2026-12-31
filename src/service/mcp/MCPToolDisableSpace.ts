import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDisableSpace extends MCPTool {
    get description(): string {
        return 'Disable a project space. Its members lose access, the content stays until delete_space';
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
        return 'disable_space';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Disable space';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.space.disable(await this.getSpace(args));
    }
}
