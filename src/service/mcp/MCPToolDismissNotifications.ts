import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDismissNotifications extends MCPTool {
    get description(): string {
        return 'Dismiss notifications of the user';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ACTIVITY;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            ids: z.array(z.string().min(1)).min(1).describe('IDs from list_notifications'),
        };
    }

    get name(): string {
        return 'dismiss_notifications';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Dismiss notifications';
    }

    protected async execute(args: Record<string, unknown>): Promise<void> {
        await this.client.activity.dismissNotifications(args.ids as string[]);
    }
}
