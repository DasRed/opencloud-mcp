import type GrantInterface from '@/model/GrantInterface';

export default interface ShareOutgoingInterface {
    folder?: true;
    grants: GrantInterface[];
    id: string;
    path: string;
    space: string;
}
