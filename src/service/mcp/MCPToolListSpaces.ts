import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListSpaces extends MCPTool {
    get description(): string {
        return 'List all spaces the user can see: the personal space, project spaces and shares. Start here to learn the names';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SPACES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_spaces';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List spaces';
    }

    protected async execute(): Promise<unknown> {
        return {spaces: await this.client.space.getSpaces()};
    }
}
