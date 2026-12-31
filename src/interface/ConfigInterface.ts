export default interface ConfigInterface {
    mcp: {
        /** Offer the tools that manage users, groups and all spaces of the instance */
        adminTools: boolean;
        /** Optional bearer token required on the MCP endpoint */
        authToken: string;
        /** Largest file in bytes that is read, uploaded or downloaded */
        maxFileSize: number;
        path: string;
        readOnly: boolean;
        /** Tool groups to offer; empty offers all */
        toolGroups: string[];
        /** Tool name patterns to keep, * as wildcard; empty keeps all */
        toolsAllow: string[];
        /** Tool name patterns to remove, * as wildcard */
        toolsDeny: string[];
    };
    opencloud: {
        /** App token of the user, not the password of the account */
        appToken: string;
        /** Timeout of a single request against OpenCloud in milliseconds */
        timeout: number;
        url: string;
        username: string;
    };
    server: {
        host: string;
        logLevel: string;
        port: number;
    };
    version: string;
}
