import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPImage from '@/service/mcp/MCPImage';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolPreviewImage extends MCPTool {
    get description(): string {
        return 'Look at an image or the first page of a document as OpenCloud renders it. Returns the image itself';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            size:  z.number().int().min(32).max(2048).default(1024).describe('Longest side in pixels'),
        };
    }

    get name(): string {
        return 'preview_image';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Preview image';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const {data, mimeType} = await this.client.item.preview(await this.getSpace(args), args.path as string, args.size as number);

        return new MCPImage(data, mimeType);
    }
}
