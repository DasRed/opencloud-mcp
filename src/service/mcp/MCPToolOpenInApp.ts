import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolOpenInApp extends MCPTool {
    get description(): string {
        return 'Get the link that opens a file in an app like Collabora in the web UI. The user needs to be signed in there';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.APPS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            app:   z.string().min(1).optional().describe('Name from list_apps, default is the default app of the type'),
        };
    }

    get name(): string {
        return 'open_in_app';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Get link to open in app';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {url: await this.client.app.openInApp(await this.getSpace(args), args.path as string, args.app as string | undefined)};
    }
}
