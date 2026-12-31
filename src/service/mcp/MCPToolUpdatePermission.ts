import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolUpdatePermission extends MCPTool {
    get description(): string {
        return 'Change the role or expiry of a share or space member, or the type, name or expiry of a link';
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
            role:          z.string().min(1).optional().describe('New role of a share or member'),
            type:          z.enum(['blocksDownload', 'createOnly', 'edit', 'internal', 'upload', 'view']).optional().describe('New kind of access of a link'),
            name:          z.string().min(1).optional().describe('New name of a link'),
            expires:       z.iso.datetime({offset: true}).nullable().optional().describe('New end of the access, null removes it'),
        };
    }

    get name(): string {
        return 'update_permission';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Change share or link';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.share.update(await this.getSpace(args), args.path as string, args.permission_id as string, {
            expires: args.expires as string | null | undefined,
            name:    args.name as string | undefined,
            role:    args.role as string | undefined,
            type:    args.type as string | undefined,
        });
    }
}
