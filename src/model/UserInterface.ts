import type PersonInterface from '@/model/PersonInterface';

export default interface UserInterface extends PersonInterface {
    enabled?: boolean;
    groups?: string[];
    language?: string;
    role?: string;
}
