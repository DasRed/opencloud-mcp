export default interface GraphRoleInterface {
    description?: string;
    displayName?: string;
    id: string;
    rolePermissions?: {condition?: string}[];
}
