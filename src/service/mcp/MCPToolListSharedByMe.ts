import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListSharedByMe extends MCPTool {
    get description(): string {
        return 'List files and folders the user shares, each with its shares and links';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_shared_by_me';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List own shares';
    }

    protected async execute(): Promise<unknown> {
        return {shares: await this.client.share.getOutgoing()};
    }
}
