import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolFindUsers extends MCPTool {
    get description(): string {
        return 'Find users by a part of their name, login or mail address';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.PEOPLE;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            query: z.string().min(3).describe('At least three characters of the name, login or mail address'),
        };
    }

    get name(): string {
        return 'find_users';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Find users';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {users: await this.client.person.findUsers(args.query as string)};
    }
}
