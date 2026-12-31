import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRestoreSpace extends MCPTool {
    get description(): string {
        return 'Enable a disabled project space again';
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
        return 'restore_space';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Enable space again';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.space.restore(await this.getSpace(args));
    }
}
