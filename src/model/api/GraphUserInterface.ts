import type GraphAppRoleAssignmentInterface from '@/model/api/GraphAppRoleAssignmentInterface';
import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';

export default interface GraphUserInterface {
    accountEnabled?: boolean;
    appRoleAssignments?: GraphAppRoleAssignmentInterface[];
    displayName?: string;
    id?: string;
    mail?: string;
    memberOf?: GraphIdentityInterface[];
    onPremisesSamAccountName?: string;
    preferredLanguage?: string;
}
