import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';
import type GraphParentReferenceInterface from '@/model/api/GraphParentReferenceInterface';
import type GraphPermissionInterface from '@/model/api/GraphPermissionInterface';

export default interface GraphDriveItemInterface {
    '@UI.Hidden'?: boolean;
    '@client.synchronize'?: boolean;
    '@libre.graph.me.following'?: boolean;
    '@libre.graph.permissions.actions.allowedValues'?: string[];
    '@libre.graph.shareTypes'?: string[];
    '@libre.graph.tags'?: string[];
    'audio'?: object;
    'createdBy'?: {user?: GraphIdentityInterface};
    'file'?: {mimeType?: string};
    'folder'?: object;
    'id'?: string;
    'image'?: object;
    'lastModifiedDateTime'?: string;
    'location'?: object;
    'name'?: string;
    'parentReference'?: GraphParentReferenceInterface;
    'permissions'?: GraphPermissionInterface[];
    'photo'?: object;
    'remoteItem'?: GraphDriveItemInterface;
    'root'?: object;
    'size'?: number;
    'specialFolder'?: {name?: string};
    'video'?: object;
    'webUrl'?: string;
}
