import ToolGroupEnum from '@/enum/ToolGroupEnum';
import env from '@/env';
import type ConfigInterface from '@/interface/ConfigInterface';
import ListParser from '@/service/ListParser';
import {readFileSync} from 'node:fs';

// package.json sits one level above src/config.ts and dist/index.js, also inside the Docker image
const {version} = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {version: string};

const config: ConfigInterface = {
    mcp:       {
        adminTools:  env('OPENCLOUD_MCP_ADMIN_TOOLS', false),
        authToken:   env('OPENCLOUD_MCP_AUTH_TOKEN', ''),
        maxFileSize: env('OPENCLOUD_MCP_MAX_FILE_SIZE', 10 * 1024 * 1024),
        path:        env('OPENCLOUD_MCP_PATH', '/mcp'),
        readOnly:    env('OPENCLOUD_MCP_READ_ONLY', true),
        toolGroups:  ListParser.parse(env('OPENCLOUD_MCP_TOOL_GROUPS', '')),
        toolsAllow:  ListParser.parse(env('OPENCLOUD_MCP_TOOLS_ALLOW', '')),
        toolsDeny:   ListParser.parse(env('OPENCLOUD_MCP_TOOLS_DENY', '')),
    },
    opencloud: {
        appToken: env<string>('OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN'),
        timeout:  env('OPENCLOUD_MCP_OPENCLOUD_TIMEOUT', 60000),
        url:      env<string>('OPENCLOUD_MCP_OPENCLOUD_URL'),
        username: env<string>('OPENCLOUD_MCP_OPENCLOUD_USERNAME'),
    },
    server:    {
        host:     env('OPENCLOUD_MCP_SERVER_HOST', '0.0.0.0'),
        logLevel: env('OPENCLOUD_MCP_SERVER_LOG_LEVEL', 'info'),
        port:     env('OPENCLOUD_MCP_SERVER_PORT', 3000),
    },
    version,
};

const groups: string[] = Object.values(ToolGroupEnum).filter((group) => group !== ToolGroupEnum.ADMIN);
const unknown          = config.mcp.toolGroups.filter((group) => groups.includes(group) === false);

if (unknown.length > 0) {
    console.error(`Environment variable OPENCLOUD_MCP_TOOL_GROUPS has unknown groups: ${unknown.join(', ')}. Possible are: ${groups.join(', ')}.`);
    process.exit(1);
}

export default config;
