import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolAssignRole extends MCPTool {
    get description(): string {
        return 'Give a user another role in the instance, it replaces the current one';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            user: z.string().min(1).describe('Login, name, mail address or ID of the user'),
            role: z.string().min(1).describe('Name or ID from list_user_roles'),
        };
    }

    get name(): string {
        return 'assign_role';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Assign user role';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const {id} = await this.client.person.find(args.user as string, ['user']);

        return {role: await this.client.person.assignRole(id, args.role as string)};
    }
}
