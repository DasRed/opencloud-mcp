import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolCreateUser extends MCPTool {
    get description(): string {
        return 'Create a user with an initial password. The role is User until assign_role changes it';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            login:    z.string().min(1).describe('Login name'),
            name:     z.string().min(1).describe('Display name'),
            mail:     z.email().describe('Mail address'),
            password: z.string().min(1).describe('Initial password'),
        };
    }

    get name(): string {
        return 'create_user';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Create user';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.person.createUser({
            login:    args.login as string,
            mail:     args.mail as string,
            name:     args.name as string,
            password: args.password as string,
        });
    }
}
