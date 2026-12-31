import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListUserRoles extends MCPTool {
    get description(): string {
        return 'List the roles a user can have in the instance, like Admin or User';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_user_roles';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List user roles';
    }

    protected async execute(): Promise<unknown> {
        return {roles: await this.client.person.getRoles()};
    }
}
