export default interface ShareReceivedInterface {
    accepted: boolean;
    by?: string;
    folder?: true;
    hidden?: true;
    id: string;
    itemId: string;
    name: string;
    role?: string;
    /** ID of the virtual space that holds the shares of the user */
    sharesSpaceId: string;
}
