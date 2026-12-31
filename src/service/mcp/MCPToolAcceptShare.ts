import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolAcceptShare extends MCPTool {
    get description(): string {
        return 'Accept a share, so it appears among the shares of the user';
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
        return 'accept_share';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Accept share';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.share.accept(args.share as string);
    }
}
