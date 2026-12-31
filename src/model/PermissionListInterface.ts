import type GrantInterface from '@/model/GrantInterface';
import type RoleInterface from '@/model/RoleInterface';

export default interface PermissionListInterface {
    grants: GrantInterface[];
    roles: RoleInterface[];
}
