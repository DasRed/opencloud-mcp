import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolUpdateUser extends MCPTool {
    get description(): string {
        return 'Change name, mail address, language or password of a user, or lock and unlock the account';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            user:     z.string().min(1).describe('Login, name, mail address or ID of the user'),
            name:     z.string().min(1).optional().describe('New display name'),
            mail:     z.email().optional().describe('New mail address'),
            language: z.string().min(2).optional().describe('Language code like de or en'),
            password: z.string().min(1).optional().describe('New password'),
            enabled:  z.boolean().optional().describe('false locks the account'),
        };
    }

    get name(): string {
        return 'update_user';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Change user';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const {id} = await this.client.person.find(args.user as string, ['user']);

        return this.client.person.updateUser(id, {
            enabled:  args.enabled as boolean | undefined,
            language: args.language as string | undefined,
            mail:     args.mail as string | undefined,
            name:     args.name as string | undefined,
            password: args.password as string | undefined,
        });
    }
}
