import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolCreateSpace extends MCPTool {
    get description(): string {
        return 'Create a project space, the user becomes its manager. Needs the permission to create spaces';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SPACES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            name:        z.string().min(1).describe('Name of the space'),
            description: z.string().optional().describe('Short description'),
            quota:       z.number().int().min(0).optional().describe('Limit in bytes, 0 for no limit'),
        };
    }

    get name(): string {
        return 'create_space';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Create project space';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.space.create(args.name as string, args.description as string | undefined, args.quota as number | undefined);
    }
}
