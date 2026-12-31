import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';

export default interface GraphPermissionInterface {
    'expirationDateTime'?: string | null;
    'grantedToV2'?: {group?: GraphIdentityInterface; user?: GraphIdentityInterface};
    'hasPassword'?: boolean;
    'id': string;
    'link'?: {'@libre.graph.displayName'?: string; 'type'?: string; 'webUrl'?: string};
    'roles'?: string[];
}
