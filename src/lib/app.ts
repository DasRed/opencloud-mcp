import config from '@/config';
import fastify from 'fastify';

// uploads arrive as base64 inside the JSON, which needs a third more than the file
const app = fastify({bodyLimit: Math.max(4 * 1024 * 1024, Math.ceil(config.mcp.maxFileSize * 1.4)), logger: {level: config.server.logLevel}});

export default app;
