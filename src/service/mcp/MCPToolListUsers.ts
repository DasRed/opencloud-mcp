import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListUsers extends MCPTool {
    get description(): string {
        return 'List all users of the instance';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_users';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List users';
    }

    protected async execute(): Promise<unknown> {
        return {users: await this.client.person.findUsers()};
    }
}
