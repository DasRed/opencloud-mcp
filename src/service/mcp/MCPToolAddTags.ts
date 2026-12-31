import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolAddTags extends MCPTool {
    get description(): string {
        return 'Add tags to a file or folder, returns all tags it has afterwards';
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
        return 'add_tags';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Add tags';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {tags: await this.client.tag.add(await this.getSpace(args), args.path as string, args.tags as string[])};
    }
}
