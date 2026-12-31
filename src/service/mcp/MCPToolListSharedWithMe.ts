import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListSharedWithMe extends MCPTool {
    get description(): string {
        return 'List files and folders others share with the user';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_shared_with_me';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List shares from others';
    }

    protected async execute(): Promise<unknown> {
        return {shares: await this.client.share.getReceived()};
    }
}
