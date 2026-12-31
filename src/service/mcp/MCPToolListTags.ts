import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListTags extends MCPTool {
    get description(): string {
        return 'List all tags in use on files the user can see';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.TAGS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_tags';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List tags';
    }

    protected async execute(): Promise<unknown> {
        return this.client.tag.getTags();
    }
}
