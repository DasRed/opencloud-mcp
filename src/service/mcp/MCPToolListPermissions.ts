import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolListPermissions extends MCPTool {
    get description(): string {
        return 'List the shares and links of a file or folder and the roles it can be shared with. With an empty path these are the members and links of the space';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().default('').describe('Path inside the space, empty for the space itself'),
        };
    }

    get name(): string {
        return 'list_permissions';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List shares and links';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.share.getPermissions(await this.getSpace(args), args.path as string);
    }
}
