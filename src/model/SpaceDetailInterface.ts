import type SpaceInterface from '@/model/SpaceInterface';

export default interface SpaceDetailInterface extends SpaceInterface {
    image?: string;
    link?: string;
    quota?: {remaining?: number; state?: string; total: number; used: number};
    readme?: string;
}
