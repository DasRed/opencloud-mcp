import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolCreateGroup extends MCPTool {
    get description(): string {
        return 'Create a group';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ADMIN;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            name: z.string().min(1).describe('Name of the group'),
        };
    }

    get name(): string {
        return 'create_group';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Create group';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.person.createGroup(args.name as string);
    }
}
