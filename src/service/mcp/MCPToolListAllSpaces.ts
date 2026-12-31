import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListAllSpaces extends MCPTool {
    get description(): string {
        return 'List every space of the instance with owner and used storage, also personal spaces of others. Their content stays invisible';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_all_spaces';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List all spaces of the instance';
    }

    protected async execute(): Promise<unknown> {
        return {spaces: await this.client.space.getAllSpaces()};
    }
}
