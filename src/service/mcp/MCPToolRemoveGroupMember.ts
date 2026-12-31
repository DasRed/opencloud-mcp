import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRemoveGroupMember extends MCPTool {
    get description(): string {
        return 'Remove a user from a group';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            group: z.string().min(1).describe('Name or ID of the group'),
            user:  z.string().min(1).describe('Login, name, mail address or ID of the user'),
        };
    }

    get name(): string {
        return 'remove_group_member';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Remove group member';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        const group = await this.client.person.find(args.group as string, ['group']);
        const user  = await this.client.person.find(args.user as string, ['user']);

        await this.client.person.removeGroupMember(group.id, user.id);
    }
}
