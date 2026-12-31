import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolMoveItem extends MCPTool {
    get description(): string {
        return 'Move or rename a file or folder. Shares, tags and versions stay inside a space. Into another space it is copied and the original goes to the trash, there shares and versions are lost';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:        z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:         z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            target:       z.string().min(1).describe('New path including the name'),
            target_space: z.string().optional().describe('Name or ID of the target space, default is the same space'),
            overwrite:    z.boolean().default(false).describe('Replace a file that exists already'),
        };
    }

    get name(): string {
        return 'move_item';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Move or rename';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const from = await this.getSpace(args);
        const to   = args.target_space === undefined ? from : await this.client.space.find(args.target_space as string);

        await this.client.item.move({
            from,
            overwrite: args.overwrite as boolean,
            path:      args.path as string,
            target:    args.target as string,
            to,
        });

        return this.client.item.get(to, args.target as string);
    }
}
