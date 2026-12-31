import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import TextExtractor from '@/service/TextExtractor';
import TextWindow from '@/service/TextWindow';
import {z, type ZodType} from 'zod';

export default class MCPToolReadFile extends MCPTool {
    get description(): string {
        return 'Read a file as text: plain text, Markdown, CSV and code as they are, PDF and Office documents (docx, xlsx, pptx, odt, ods, odp) as extracted text. Long texts are cut, continue with offset set to nextOffset';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:          z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:           z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            offset:         z.number().int().min(0).default(0).describe('First character to return'),
            max_characters: z.number().int().min(100).max(500000).default(50000).describe('Maximum length of the returned text'),
        };
    }

    get name(): string {
        return 'read_file';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Read file as text';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const path = args.path as string;
        const file = await this.client.item.read(await this.getSpace(args), path, this.client.maxFileSize);

        return {mimeType: file.mimeType, path, ...TextWindow.cut(await TextExtractor.extract(path, file), args.offset as number, args.max_characters as number)};
    }
}
