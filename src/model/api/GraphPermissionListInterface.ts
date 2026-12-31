import type GraphPermissionInterface from '@/model/api/GraphPermissionInterface';
import type GraphRoleInterface from '@/model/api/GraphRoleInterface';

export default interface GraphPermissionListInterface {
    '@libre.graph.permissions.roles.allowedValues'?: GraphRoleInterface[];
    'value'?: GraphPermissionInterface[];
}
