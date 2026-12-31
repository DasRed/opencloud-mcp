import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolListVersions extends MCPTool {
    get description(): string {
        return 'List the earlier versions of a file, newest first';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.VERSIONS;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space: z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:  z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
        };
    }

    get name(): string {
        return 'list_versions';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'List versions';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        return {versions: await this.client.version.getVersions(await this.getSpace(args), args.path as string)};
    }
}
