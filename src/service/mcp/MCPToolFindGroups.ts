import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolFindGroups extends MCPTool {
    get description(): string {
        return 'Find groups by a part of their name';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.PEOPLE;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            query: z.string().min(3).describe('At least three characters of the name'),
        };
    }

    get name(): string {
        return 'find_groups';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Find groups';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {groups: await this.client.person.findGroups(args.query as string)};
    }
}
