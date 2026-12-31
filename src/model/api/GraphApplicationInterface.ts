import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';

export default interface GraphApplicationInterface {
    appRoles?: GraphIdentityInterface[];
    displayName?: string;
    id: string;
}
