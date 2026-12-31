import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDeleteGroup extends MCPTool {
    get description(): string {
        return 'Delete a group, its members lose the access they had through it';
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
        };
    }

    get name(): string {
        return 'delete_group';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Delete group';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        const {id} = await this.client.person.find(args.group as string, ['group']);

        await this.client.person.deleteGroup(id);
    }
}
