import ToolGroupEnum from '@/enum/ToolGroupEnum';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import MCPTool from '@/service/mcp/MCPTool';
import {isUtf8} from 'node:buffer';
import {z, type ZodType} from 'zod';

export default class MCPToolEditFile extends MCPTool {
    get description(): string {
        return 'Replace one passage of a UTF-8 text file without sending the whole file. old_text has to occur exactly once unless replace_all is set. The previous content stays available as a version';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:       z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:        z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            old_text:    z.string().min(1).describe('Text to replace, exactly as it is in the file'),
            new_text:    z.string().describe('New text, empty to delete the passage'),
            replace_all: z.boolean().default(false).describe('Replace every occurrence'),
        };
    }

    get name(): string {
        return 'edit_file';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Edit text file';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space   = await this.getSpace(args);
        const path    = args.path as string;
        const oldText = args.old_text as string;
        const {data}  = await this.client.item.read(space, path, this.client.maxFileSize);

        if (isUtf8(data) === false || data.includes(0)) {
            throw new OpenCloudExceptionInvalidInput(`"${path}" is not a UTF-8 text file`);
        }

        const parts = data.toString('utf8').split(oldText);
        if (parts.length === 1) {
            throw new OpenCloudExceptionInvalidInput('old_text does not occur in the file, read_file shows the current content');
        }
        if (parts.length > 2 && args.replace_all === false) {
            throw new OpenCloudExceptionInvalidInput(`old_text occurs ${parts.length - 1} times, pass more context or replace_all`);
        }

        const item = await this.client.item.write(space, {data: Buffer.from(parts.join(args.new_text as string), 'utf8'), overwrite: true, path});

        return {...item, replacements: parts.length - 1};
    }
}
