import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolCreateFolder extends MCPTool {
    get description(): string {
        return 'Create a folder with all folders above it. A folder that exists already is fine';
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
        return 'create_folder';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Create folder';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space = await this.getSpace(args);

        await this.client.item.createFolder(space, args.path as string);

        return this.client.item.get(space, args.path as string);
    }
}
