import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolCreateDocument extends MCPTool {
    get description(): string {
        return 'Create an empty office document. The extension decides the type, list_apps shows the possible ones';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.APPS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
        };
    }

    get name(): string {
        return 'create_document';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Create office document';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space = await this.getSpace(args);

        await this.client.app.createDocument(space, args.path as string);

        return this.client.item.get(space, args.path as string);
    }
}
