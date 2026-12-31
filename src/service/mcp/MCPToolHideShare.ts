import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolHideShare extends MCPTool {
    get description(): string {
        return 'Hide a share from the list of shares or show it again';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            share:  z.string().min(1).describe('ID or name of the share from list_shared_with_me'),
            hidden: z.boolean().default(true).describe('false shows it again'),
        };
    }

    get name(): string {
        return 'hide_share';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Hide share';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.share.setHidden(args.share as string, args.hidden as boolean);
    }
}
