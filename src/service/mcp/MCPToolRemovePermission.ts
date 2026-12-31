import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRemovePermission extends MCPTool {
    get description(): string {
        return 'Stop a share or delete a link of a file, folder or space';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:         z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:          z.string().default('').describe('Path inside the space, empty for the space itself'),
            permission_id: z.string().min(1).describe('ID of the share or link from list_permissions'),
        };
    }

    get name(): string {
        return 'remove_permission';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Remove share or link';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.share.remove(await this.getSpace(args), args.path as string, args.permission_id as string);
    }
}
