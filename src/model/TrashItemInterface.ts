export default interface TrashItemInterface {
    deleted?: string;
    folder?: true;
    /** names the item in the trash, for restoring and deleting it */
    key: string;
    path: string;
    size?: number;
    space: string;
}
