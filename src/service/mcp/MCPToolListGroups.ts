import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListGroups extends MCPTool {
    get description(): string {
        return 'List all groups of the instance';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_groups';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List groups';
    }

    protected async execute(): Promise<unknown> {
        return {groups: await this.client.person.findGroups()};
    }
}
