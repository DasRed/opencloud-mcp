import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolListGroupMembers extends MCPTool {
    get description(): string {
        return 'List the members of a group';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            group: z.string().min(1).describe('Name or ID of the group'),
        };
    }

    get name(): string {
        return 'list_group_members';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List group members';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const {id} = await this.client.person.find(args.group as string, ['group']);

        return {members: await this.client.person.getGroupMembers(id)};
    }
}
