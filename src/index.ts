import config from '@/config';
import app from '@/lib/app';
import mcpServerFactory from '@/lib/mcpServerFactory';
import route from '@/route/index';

await app.register(route);
await app.listen({host: config.server.host, port: config.server.port});

app.log.info({
    adminTools: config.mcp.adminTools,
    opencloud:  config.opencloud.url,
    readOnly:   config.mcp.readOnly,
    tools:      mcpServerFactory.getTools().map((tool) => tool.name),
    username:   config.opencloud.username,
}, 'opencloud-mcp ready');

for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, async () => {
        await app.close();
        process.exit(0);
    });
}
