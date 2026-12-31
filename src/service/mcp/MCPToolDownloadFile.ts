import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolDownloadFile extends MCPTool {
    get description(): string {
        return 'Get the raw content of any file as base64, limited by the maximum file size of the server. Prefer read_file for text and preview_image to look at images, base64 needs a lot of space';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
        };
    }

    get name(): string {
        return 'download_file';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Download file';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const path = args.path as string;
        const file = await this.client.item.read(await this.getSpace(args), path, this.client.maxFileSize);

        return {content_base64: file.data.toString('base64'), mimeType: file.mimeType, path, size: file.data.length};
    }
}
