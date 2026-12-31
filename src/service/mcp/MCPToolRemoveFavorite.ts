import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRemoveFavorite extends MCPTool {
    get description(): string {
        return 'Remove a file or folder from the favorites of the user';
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
        return 'remove_favorite';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Remove favorite';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.item.setFavorite(await this.getSpace(args), args.path as string, false);
    }
}
