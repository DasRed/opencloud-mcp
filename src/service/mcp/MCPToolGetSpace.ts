import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolGetSpace extends MCPTool {
    get description(): string {
        return 'Get a space with description, quota, used storage, readme and image';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SPACES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
        };
    }

    get name(): string {
        return 'get_space';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Get space';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.space.get(await this.getSpace(args));
    }
}
