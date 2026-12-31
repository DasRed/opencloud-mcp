import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vitest/config';

export default defineConfig({
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    test:    {
        coverage:    {
            provider: 'v8',
            include:  ['src/**/*.ts'],
        },
        environment: 'node',
        env:         {
            OPENCLOUD_MCP_AUTH_TOKEN:          'secret',
            OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN: 'app-token',
            OPENCLOUD_MCP_OPENCLOUD_URL:       'http://opencloud.test',
            OPENCLOUD_MCP_OPENCLOUD_USERNAME:  'claude',
            OPENCLOUD_MCP_SERVER_LOG_LEVEL:    'silent',
        },
        include:     ['test/**/*.test.ts'],
        watch:       false,
    },
});
