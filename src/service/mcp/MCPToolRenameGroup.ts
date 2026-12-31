import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRenameGroup extends MCPTool {
    get description(): string {
        return 'Rename a group';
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
            name:  z.string().min(1).describe('New name'),
        };
    }

    get name(): string {
        return 'rename_group';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Rename group';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        const {id} = await this.client.person.find(args.group as string, ['group']);

        await this.client.person.renameGroup(id, args.name as string);
    }
}
