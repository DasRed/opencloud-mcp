import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import SearchQueryBuilder from '@/service/SearchQueryBuilder';
import {z, type ZodType} from 'zod';

export default class MCPToolListFavorites extends MCPTool {
    get description(): string {
        return 'List the files and folders the user marked as favorite, in one or all spaces';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SEARCH;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default are all spaces'),
            limit: z.number().int().min(0).max(200).default(100).describe('Maximum number of hits'),
        };
    }

    get name(): string {
        return 'list_favorites';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List favorites';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.search.search({
            kql:    SearchQueryBuilder.build({favorites: true}),
            limit:  args.limit as number,
            space:  args.space === undefined ? undefined : await this.client.space.find(args.space as string),
            spaces: await this.client.space.getSpaces(),
        });
    }
}
