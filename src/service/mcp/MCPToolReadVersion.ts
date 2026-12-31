import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import TextExtractor from '@/service/TextExtractor';
import TextWindow from '@/service/TextWindow';
import {z, type ZodType} from 'zod';

export default class MCPToolReadVersion extends MCPTool {
    get description(): string {
        return 'Read an earlier version of a file as text, like read_file';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.VERSIONS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:          z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:           z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            key:            z.string().min(1).describe('Key of the version from list_versions'),
            offset:         z.number().int().min(0).default(0).describe('First character to return'),
            max_characters: z.number().int().min(100).max(500000).default(50000).describe('Maximum length of the returned text'),
        };
    }

    get name(): string {
        return 'read_version';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Read version as text';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const path = args.path as string;
        const file = await this.client.version.read(await this.getSpace(args), path, args.key as string, this.client.maxFileSize);

        return {mimeType: file.mimeType, path, ...TextWindow.cut(await TextExtractor.extract(path, file), args.offset as number, args.max_characters as number)};
    }
}
