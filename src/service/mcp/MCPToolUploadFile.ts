import ToolGroupEnum from '@/enum/ToolGroupEnum';
import OpenCloudExceptionTooLarge from '@/service/exception/OpenCloudExceptionTooLarge';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolUploadFile extends MCPTool {
    get description(): string {
        return 'Upload a file of any type from base64 content, with all folders above it. Limited by the maximum file size of the server';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:          z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:           z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            content_base64: z.base64().describe('Content of the file as base64'),
            overwrite:      z.boolean().default(false).describe('Replace a file that exists already'),
            modified:       z.iso.datetime({offset: true}).optional().describe('Modification time to set, ISO 8601 with time zone'),
        };
    }

    get name(): string {
        return 'upload_file';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Upload file';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const data = Buffer.from(args.content_base64 as string, 'base64');
        if (data.length > this.client.maxFileSize) {
            throw new OpenCloudExceptionTooLarge(args.path as string, this.client.maxFileSize);
        }

        return this.client.item.write(await this.getSpace(args), {
            data,
            modified:  args.modified as string | undefined,
            overwrite: args.overwrite as boolean,
            path:      args.path as string,
        });
    }
}
