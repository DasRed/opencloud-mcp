import ToolGroupEnum from '@/enum/ToolGroupEnum';
import type EntryInterface from '@/model/EntryInterface';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolListFolder extends MCPTool {
    get description(): string {
        return 'List the files and folders in a folder of a space, with size and modification time. Pass depth to include subfolders. Use search to find a file whose folder is unknown';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.FILES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().default('').describe('Path inside the space, empty for the space itself'),
            depth: z.number().int().min(1).max(10).default(1).describe('How many levels of folders to list'),
            limit: z.number().int().min(1).max(5000).default(500).describe('Maximum number of entries'),
        };
    }

    get name(): string {
        return 'list_folder';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List folder';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space                     = await this.getSpace(args);
        const limit                     = args.limit as number;
        const entries: EntryInterface[] = [];
        let folders                     = [args.path as string];

        for (let level = 0; level < (args.depth as number) && folders.length > 0 && entries.length <= limit; level++) {
            const next: string[] = [];

            for (const folder of folders) {
                const found = await this.client.item.list(space, folder);

                entries.push(...found);
                next.push(...found.filter((entry) => entry.folder === true).map((entry) => entry.path));

                if (entries.length > limit) {
                    break;
                }
            }

            folders = next;
        }

        return {entries: entries.slice(0, limit), space: space.name, truncated: entries.length > limit};
    }
}
