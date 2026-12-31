import config from '@/config';
import openCloudAPIClient from '@/lib/openCloudAPIClient';
import MCPServerFactory from '@/service/mcp/MCPServerFactory';
import MCPToolAcceptShare from '@/service/mcp/MCPToolAcceptShare';
import MCPToolAddFavorite from '@/service/mcp/MCPToolAddFavorite';
import MCPToolAddGroupMember from '@/service/mcp/MCPToolAddGroupMember';
import MCPToolAddSpaceMember from '@/service/mcp/MCPToolAddSpaceMember';
import MCPToolAddTags from '@/service/mcp/MCPToolAddTags';
import MCPToolAssignRole from '@/service/mcp/MCPToolAssignRole';
import MCPToolCopyItem from '@/service/mcp/MCPToolCopyItem';
import MCPToolCreateDocument from '@/service/mcp/MCPToolCreateDocument';
import MCPToolCreateFolder from '@/service/mcp/MCPToolCreateFolder';
import MCPToolCreateGroup from '@/service/mcp/MCPToolCreateGroup';
import MCPToolCreateLink from '@/service/mcp/MCPToolCreateLink';
import MCPToolCreateSpace from '@/service/mcp/MCPToolCreateSpace';
import MCPToolCreateUser from '@/service/mcp/MCPToolCreateUser';
import MCPToolDeclineShare from '@/service/mcp/MCPToolDeclineShare';
import MCPToolDeleteFromTrash from '@/service/mcp/MCPToolDeleteFromTrash';
import MCPToolDeleteGroup from '@/service/mcp/MCPToolDeleteGroup';
import MCPToolDeleteItem from '@/service/mcp/MCPToolDeleteItem';
import MCPToolDeleteSpace from '@/service/mcp/MCPToolDeleteSpace';
import MCPToolDeleteUser from '@/service/mcp/MCPToolDeleteUser';
import MCPToolDisableSpace from '@/service/mcp/MCPToolDisableSpace';
import MCPToolDismissNotifications from '@/service/mcp/MCPToolDismissNotifications';
import MCPToolDownloadFile from '@/service/mcp/MCPToolDownloadFile';
import MCPToolEditFile from '@/service/mcp/MCPToolEditFile';
import MCPToolEmptyTrash from '@/service/mcp/MCPToolEmptyTrash';
import MCPToolFindGroups from '@/service/mcp/MCPToolFindGroups';
import MCPToolFindUsers from '@/service/mcp/MCPToolFindUsers';
import MCPToolGetItem from '@/service/mcp/MCPToolGetItem';
import MCPToolGetMe from '@/service/mcp/MCPToolGetMe';
import MCPToolGetSpace from '@/service/mcp/MCPToolGetSpace';
import MCPToolGetUser from '@/service/mcp/MCPToolGetUser';
import MCPToolHideShare from '@/service/mcp/MCPToolHideShare';
import MCPToolListActivities from '@/service/mcp/MCPToolListActivities';
import MCPToolListAllSpaces from '@/service/mcp/MCPToolListAllSpaces';
import MCPToolListApps from '@/service/mcp/MCPToolListApps';
import MCPToolListFavorites from '@/service/mcp/MCPToolListFavorites';
import MCPToolListFolder from '@/service/mcp/MCPToolListFolder';
import MCPToolListGroupMembers from '@/service/mcp/MCPToolListGroupMembers';
import MCPToolListGroups from '@/service/mcp/MCPToolListGroups';
import MCPToolListNotifications from '@/service/mcp/MCPToolListNotifications';
import MCPToolListPermissions from '@/service/mcp/MCPToolListPermissions';
import MCPToolListSharedByMe from '@/service/mcp/MCPToolListSharedByMe';
import MCPToolListSharedWithMe from '@/service/mcp/MCPToolListSharedWithMe';
import MCPToolListShareRoles from '@/service/mcp/MCPToolListShareRoles';
import MCPToolListSpaces from '@/service/mcp/MCPToolListSpaces';
import MCPToolListTags from '@/service/mcp/MCPToolListTags';
import MCPToolListTrash from '@/service/mcp/MCPToolListTrash';
import MCPToolListUserRoles from '@/service/mcp/MCPToolListUserRoles';
import MCPToolListUsers from '@/service/mcp/MCPToolListUsers';
import MCPToolListVersions from '@/service/mcp/MCPToolListVersions';
import MCPToolMoveItem from '@/service/mcp/MCPToolMoveItem';
import MCPToolOpenInApp from '@/service/mcp/MCPToolOpenInApp';
import MCPToolPreviewImage from '@/service/mcp/MCPToolPreviewImage';
import MCPToolReadFile from '@/service/mcp/MCPToolReadFile';
import MCPToolReadVersion from '@/service/mcp/MCPToolReadVersion';
import MCPToolRemoveFavorite from '@/service/mcp/MCPToolRemoveFavorite';
import MCPToolRemoveGroupMember from '@/service/mcp/MCPToolRemoveGroupMember';
import MCPToolRemovePermission from '@/service/mcp/MCPToolRemovePermission';
import MCPToolRemoveTags from '@/service/mcp/MCPToolRemoveTags';
import MCPToolRenameGroup from '@/service/mcp/MCPToolRenameGroup';
import MCPToolRestoreFromTrash from '@/service/mcp/MCPToolRestoreFromTrash';
import MCPToolRestoreSpace from '@/service/mcp/MCPToolRestoreSpace';
import MCPToolRestoreVersion from '@/service/mcp/MCPToolRestoreVersion';
import MCPToolSearch from '@/service/mcp/MCPToolSearch';
import MCPToolSetLinkPassword from '@/service/mcp/MCPToolSetLinkPassword';
import MCPToolShareItem from '@/service/mcp/MCPToolShareItem';
import MCPToolUpdatePermission from '@/service/mcp/MCPToolUpdatePermission';
import MCPToolUpdateSpace from '@/service/mcp/MCPToolUpdateSpace';
import MCPToolUpdateUser from '@/service/mcp/MCPToolUpdateUser';
import MCPToolUploadFile from '@/service/mcp/MCPToolUploadFile';
import MCPToolWriteFile from '@/service/mcp/MCPToolWriteFile';

const INSTRUCTIONS = 'OpenCloud stores files in spaces: one personal space per user, project spaces for teams and the shares of others. '
    + 'Tools take the name or ID of a space, without one they use the personal space; list_spaces shows all of them. Paths are relative to the space and have no leading slash. '
    + 'Use search if the folder is unknown and list_folder to browse. Deleted files go to the trash and overwritten files stay available as versions. Times are ISO 8601, sizes are bytes.';

const mcpServerFactory = new MCPServerFactory({
    adminTools:   config.mcp.adminTools,
    instructions: INSTRUCTIONS,
    readOnly:     config.mcp.readOnly,
    toolGroups:   config.mcp.toolGroups,
    tools:        [
        new MCPToolListFolder(openCloudAPIClient),
        new MCPToolGetItem(openCloudAPIClient),
        new MCPToolReadFile(openCloudAPIClient),
        new MCPToolDownloadFile(openCloudAPIClient),
        new MCPToolPreviewImage(openCloudAPIClient),
        new MCPToolWriteFile(openCloudAPIClient),
        new MCPToolEditFile(openCloudAPIClient),
        new MCPToolUploadFile(openCloudAPIClient),
        new MCPToolCreateFolder(openCloudAPIClient),
        new MCPToolMoveItem(openCloudAPIClient),
        new MCPToolCopyItem(openCloudAPIClient),
        new MCPToolDeleteItem(openCloudAPIClient),
        new MCPToolAddFavorite(openCloudAPIClient),
        new MCPToolRemoveFavorite(openCloudAPIClient),
        new MCPToolSearch(openCloudAPIClient),
        new MCPToolListFavorites(openCloudAPIClient),
        new MCPToolListTags(openCloudAPIClient),
        new MCPToolAddTags(openCloudAPIClient),
        new MCPToolRemoveTags(openCloudAPIClient),
        new MCPToolListTrash(openCloudAPIClient),
        new MCPToolRestoreFromTrash(openCloudAPIClient),
        new MCPToolDeleteFromTrash(openCloudAPIClient),
        new MCPToolEmptyTrash(openCloudAPIClient),
        new MCPToolListVersions(openCloudAPIClient),
        new MCPToolReadVersion(openCloudAPIClient),
        new MCPToolRestoreVersion(openCloudAPIClient),
        new MCPToolListShareRoles(openCloudAPIClient),
        new MCPToolListPermissions(openCloudAPIClient),
        new MCPToolShareItem(openCloudAPIClient),
        new MCPToolCreateLink(openCloudAPIClient),
        new MCPToolUpdatePermission(openCloudAPIClient),
        new MCPToolSetLinkPassword(openCloudAPIClient),
        new MCPToolRemovePermission(openCloudAPIClient),
        new MCPToolListSharedWithMe(openCloudAPIClient),
        new MCPToolListSharedByMe(openCloudAPIClient),
        new MCPToolAcceptShare(openCloudAPIClient),
        new MCPToolDeclineShare(openCloudAPIClient),
        new MCPToolHideShare(openCloudAPIClient),
        new MCPToolListSpaces(openCloudAPIClient),
        new MCPToolGetSpace(openCloudAPIClient),
        new MCPToolCreateSpace(openCloudAPIClient),
        new MCPToolUpdateSpace(openCloudAPIClient),
        new MCPToolDisableSpace(openCloudAPIClient),
        new MCPToolRestoreSpace(openCloudAPIClient),
        new MCPToolDeleteSpace(openCloudAPIClient),
        new MCPToolAddSpaceMember(openCloudAPIClient),
        new MCPToolGetMe(openCloudAPIClient),
        new MCPToolFindUsers(openCloudAPIClient),
        new MCPToolFindGroups(openCloudAPIClient),
        new MCPToolListActivities(openCloudAPIClient),
        new MCPToolListNotifications(openCloudAPIClient),
        new MCPToolDismissNotifications(openCloudAPIClient),
        new MCPToolListApps(openCloudAPIClient),
        new MCPToolOpenInApp(openCloudAPIClient),
        new MCPToolCreateDocument(openCloudAPIClient),
        new MCPToolListAllSpaces(openCloudAPIClient),
        new MCPToolListUsers(openCloudAPIClient),
        new MCPToolGetUser(openCloudAPIClient),
        new MCPToolCreateUser(openCloudAPIClient),
        new MCPToolUpdateUser(openCloudAPIClient),
        new MCPToolDeleteUser(openCloudAPIClient),
        new MCPToolListUserRoles(openCloudAPIClient),
        new MCPToolAssignRole(openCloudAPIClient),
        new MCPToolListGroups(openCloudAPIClient),
        new MCPToolCreateGroup(openCloudAPIClient),
        new MCPToolRenameGroup(openCloudAPIClient),
        new MCPToolDeleteGroup(openCloudAPIClient),
        new MCPToolListGroupMembers(openCloudAPIClient),
        new MCPToolAddGroupMember(openCloudAPIClient),
        new MCPToolRemoveGroupMember(openCloudAPIClient),
    ],
    toolsAllow:   config.mcp.toolsAllow,
    toolsDeny:    config.mcp.toolsDeny,
    version:      config.version,
});

export default mcpServerFactory;
