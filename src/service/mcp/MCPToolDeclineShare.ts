import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDeclineShare extends MCPTool {
    get description(): string {
        return 'Decline a share or remove an accepted one. It can be accepted again';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            share: z.string().min(1).describe('ID or name of the share from list_shared_with_me'),
        };
    }

    get name(): string {
        return 'decline_share';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Decline share';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.share.decline(args.share as string);
    }
}
