export default interface ItemInterface {
    audio?: object;
    favorite?: true;
    folder?: true;
    id: string;
    image?: object;
    link?: string;
    location?: object;
    mimeType?: string;
    modified?: string;
    path: string;
    /** what the user may do with it, like content/read or standard/delete */
    permissions?: string[];
    photo?: object;
    /** how it is shared, like user or link */
    shared?: string[];
    size?: number;
    space: string;
    spaceName?: string;
    tags?: string[];
    video?: object;
}
