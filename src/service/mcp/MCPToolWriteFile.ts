import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolWriteFile extends MCPTool {
    get description(): string {
        return 'Create a text file with all folders above it, or replace its whole content with overwrite. The previous content stays available as a version. Use edit_file for small changes and upload_file for binary files';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:     z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:      z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            content:   z.string().describe('The whole content of the file'),
            overwrite: z.boolean().default(false).describe('Replace a file that exists already'),
        };
    }

    get name(): string {
        return 'write_file';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Write text file';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return this.client.item.write(await this.getSpace(args), {
            data:      Buffer.from(args.content as string, 'utf8'),
            overwrite: args.overwrite as boolean,
            path:      args.path as string,
        });
    }
}
