import type GraphDriveItemInterface from '@/model/api/GraphDriveItemInterface';
import type GraphIdentityInterface from '@/model/api/GraphIdentityInterface';

export default interface GraphDriveInterface {
    description?: string;
    driveType?: string;
    id?: string;
    name?: string;
    owner?: {user?: GraphIdentityInterface};
    quota?: {remaining?: number; state?: string; total?: number; used?: number};
    root?: {deleted?: {state?: string}; eTag?: string};
    special?: GraphDriveItemInterface[];
    webUrl?: string;
}
