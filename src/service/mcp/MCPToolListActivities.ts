import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolListActivities extends MCPTool {
    get description(): string {
        return 'List what happened to a file, a folder with everything below it, or a whole space, newest first';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ACTIVITY;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().default('').describe('Path inside the space, empty for the space itself'),
            limit: z.number().int().min(1).max(500).default(50).describe('Maximum number of activities'),
        };
    }

    get name(): string {
        return 'list_activities';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List activities';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {activities: await this.client.activity.getActivities(await this.getSpace(args), args.path as string, args.limit as number)};
    }
}
