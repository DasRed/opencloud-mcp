import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRestoreFromTrash extends MCPTool {
    get description(): string {
        return 'Restore a deleted file or folder to its old place or to another path. Fails if something is there already';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.TRASH;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:  z.string().optional().describe('Name or ID of the space, default is the personal space'),
            key:    z.string().min(1).describe('Key of the item from list_trash'),
            target: z.string().min(1).optional().describe('Path to restore to, default is the old one'),
        };
    }

    get name(): string {
        return 'restore_from_trash';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Restore from trash';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space = await this.getSpace(args);

        return this.client.item.get(space, await this.client.trash.restore(space, args.key as string, args.target as string | undefined));
    }
}
