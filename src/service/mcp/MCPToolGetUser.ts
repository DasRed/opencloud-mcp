import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolGetUser extends MCPTool {
    get description(): string {
        return 'Get a user with groups and role';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            user: z.string().min(1).describe('Login, name, mail address or ID of the user'),
        };
    }

    get name(): string {
        return 'get_user';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Get user';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const {id} = await this.client.person.find(args.user as string, ['user']);

        return this.client.person.getUser(id);
    }
}
