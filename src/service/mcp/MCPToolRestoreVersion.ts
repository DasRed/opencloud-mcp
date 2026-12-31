import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolRestoreVersion extends MCPTool {
    get description(): string {
        return 'Make an earlier version the current content of a file. The current content becomes a version itself';
    }

    get destructive(): boolean {
        return true;
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.VERSIONS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            key:   z.string().min(1).describe('Key of the version from list_versions'),
        };
    }

    get name(): string {
        return 'restore_version';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Restore version';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space = await this.getSpace(args);

        await this.client.version.restore(space, args.path as string, args.key as string);

        return this.client.item.get(space, args.path as string);
    }
}
