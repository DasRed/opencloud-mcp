import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolShareItem extends MCPTool {
    get description(): string {
        return 'Share a file or folder with users or groups of this OpenCloud';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SHARING;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:      z.string().optional().describe('Name or ID of the space, default is the personal space'),
            path:       z.string().min(1).describe('Path inside the space, e.g. Documents/plan.md'),
            recipients: z.array(z.string().min(1)).min(1).describe('Logins, names, mail addresses or IDs of users and groups'),
            role:       z.string().min(1).default('Can view').describe('Name or ID of the role from list_permissions'),
            expires:    z.iso.datetime({offset: true}).optional().describe('End of the access, ISO 8601 with time zone'),
        };
    }

    get name(): string {
        return 'share_item';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Share file or folder';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space      = await this.getSpace(args);
        const recipients = await Promise.all((args.recipients as string[]).map((recipient) => this.client.person.find(recipient)));
        const grants     = await this.client.share.share(space, args.path as string, {expires: args.expires as string | undefined, recipients, role: args.role as string});

        return {grants};
    }
}
