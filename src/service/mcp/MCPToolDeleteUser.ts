import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDeleteUser extends MCPTool {
    get description(): string {
        return 'Delete a user together with the personal space. This cannot be undone';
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
        };
    }

    get name(): string {
        return 'delete_user';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Delete user';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        const {id} = await this.client.person.find(args.user as string, ['user']);

        await this.client.person.deleteUser(id);
    }
}
