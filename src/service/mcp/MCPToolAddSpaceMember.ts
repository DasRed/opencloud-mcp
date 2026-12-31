import ToolGroupEnum from '@/enum/ToolGroupEnum';
import MCPTool from '@/service/mcp/MCPTool';
import {z, type ZodType} from 'zod';

export default class MCPToolAddSpaceMember extends MCPTool {
    get description(): string {
        return 'Give users or groups access to a project space. list_permissions with an empty path shows the members, update_permission and remove_permission change them';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SPACES;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            space:   z.string().min(1).describe('Name or ID of the space'),
            members: z.array(z.string().min(1)).min(1).describe('Logins, names, mail addresses or IDs of users and groups'),
            role:    z.string().min(1).default('Can view').describe('Name or ID of the role from list_permissions'),
            expires: z.iso.datetime({offset: true}).optional().describe('End of the access, ISO 8601 with time zone'),
        };
    }

    get name(): string {
        return 'add_space_member';
    }

    get readOnly(): boolean {
        return false;
    }

    get title(): string {
        return 'Add space member';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const space   = await this.getSpace(args);
        const members = await Promise.all((args.members as string[]).map((member) => this.client.person.find(member)));
        const grants  = await this.client.share.share(space, '', {expires: args.expires as string | undefined, recipients: members, role: args.role as string});

        return {grants};
    }
}
