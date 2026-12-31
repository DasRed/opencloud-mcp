import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListShareRoles extends MCPTool {
    get description(): string {
        return 'List all roles for shares and space members with what they are for (file, folder or space)';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_share_roles';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List share roles';
    }

    protected async execute(): Promise<unknown> {
        return {roles: await this.client.share.getRoles()};
    }
}
