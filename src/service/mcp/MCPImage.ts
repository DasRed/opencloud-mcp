import type {CallToolResult} from '@modelcontextprotocol/sdk/types.js';

// A tool returns this instead of data to show an image to the model.
export default class MCPImage {
    protected readonly data: Buffer;
    protected readonly mimeType: string;

    constructor(data: Buffer, mimeType: string) {
        this.data     = data;
        this.mimeType = mimeType;
    }

    toResult(): CallToolResult {
        return {content: [{data: this.data.toString('base64'), mimeType: this.mimeType, type: 'image'}]};
    }
}
