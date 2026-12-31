import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolUpdateSpace extends MCPTool {
    get description(): string {
        return 'Change name, description, quota, readme or image of a space';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SPACES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:       z.string().min(1).describe('Name or ID of the space'),
            name:        z.string().min(1).optional().describe('New name'),
            description: z.string().optional().describe('New description'),
            quota:       z.number().int().min(0).optional().describe('Limit in bytes, 0 for no limit'),
            readme:      z.string().min(1).optional().describe('Path of a Markdown file in the space that is shown as its description page'),
            image:       z.string().min(1).optional().describe('Path of an image in the space that is shown as its picture'),
        };
    }

    get name(): string {
        return 'update_space';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Change space';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.space.update(await this.getSpace(args), {
            description: args.description as string | undefined,
            image:       args.image as string | undefined,
            name:        args.name as string | undefined,
            quota:       args.quota as number | undefined,
            readme:      args.readme as string | undefined,
        });
    }
}
