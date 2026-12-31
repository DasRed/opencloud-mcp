export default interface TextWindowInterface {
    content: string;
    /** offset for the next call, missing at the end of the text */
    nextOffset?: number;
    /** length of the whole text in characters */
    total: number;
}
