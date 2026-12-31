import type PersonInterface from '@/model/PersonInterface';

export default interface GrantInterface {
    expires?: string;
    id: string;
    link?: {name?: string; password: boolean; type: string; url: string};
    role?: string;
    to?: PersonInterface;
}
