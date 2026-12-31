import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRemoveTags extends MCPTool {
    get description(): string {
        return 'Remove tags from a file or folder, returns the tags that are left';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.TAGS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            tags:  z.array(z.string().min(1)).min(1).describe('Tags, without commas'),
        };
    }

    get name(): string {
        return 'remove_tags';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Remove tags';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {tags: await this.client.tag.remove(await this.getSpace(args), args.path as string, args.tags as string[])};
    }
}
