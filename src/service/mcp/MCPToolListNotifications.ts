import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListNotifications extends MCPTool {
    get description(): string {
        return 'List the notifications of the user, newest first';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.ACTIVITY;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_notifications';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List notifications';
    }

    protected async execute(): Promise<unknown> {
        return {notifications: await this.client.activity.getNotifications()};
    }
}
