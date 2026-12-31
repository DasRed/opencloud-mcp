import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import type {ZodType} from 'zod';

export default class MCPToolListApps extends MCPTool {
    get description(): string {
        return 'List the apps OpenCloud opens files with, like Collabora, with the file types they open and create';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.APPS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {};
    }

    get name(): string {
        return 'list_apps';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List apps';
    }

    protected async execute(): Promise<unknown> {
        return {apps: await this.client.app.getApps()};
    }
}
