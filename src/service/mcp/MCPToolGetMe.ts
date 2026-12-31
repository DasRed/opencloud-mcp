import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolGetMe extends MCPTool {
    get description(): string {
        return 'Get the user this server is signed in as, with groups and language';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.PEOPLE;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'get_me';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Get signed-in user';
    }

    protected async execute(): Promise<unknown> {
        return this.client.person.getMe();
    }
}
