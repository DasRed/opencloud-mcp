import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolCreateLink extends MCPTool {
    get description(): string {
        return 'Create a link to a file, folder or space. Everyone with the link has access, only the type internal needs a login and permission. OpenCloud requires a password by default';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:    z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:     z.string().default('').describe('Path inside the space, empty for the space itself'),
            type:     z.enum(['blocksDownload', 'createOnly', 'edit', 'internal', 'upload', 'view']).default('view').describe('Kind of access'),
            password: z.string().min(1).optional().describe('Password of the link'),
            name:     z.string().min(1).optional().describe('Name of the link'),
            expires:  z.iso.datetime({offset: true}).optional().describe('End of the access, ISO 8601 with time zone'),
        };
    }

    get name(): string {
        return 'create_link';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Create link';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.share.createLink(await this.getSpace(args), args.path as string, {
            expires:  args.expires as string | undefined,
            name:     args.name as string | undefined,
            password: args.password as string | undefined,
            type:     args.type as string,
        });
    }
}
