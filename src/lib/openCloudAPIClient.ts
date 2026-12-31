import config from '@/config';
import OpenCloudAPIClient from '@/service/OpenCloudAPIClient';
import OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';

const openCloudAPIClient = new OpenCloudAPIClient(new OpenCloudHTTPClient({
    appToken: config.opencloud.appToken,
    timeout:  config.opencloud.timeout,
    url:      config.opencloud.url,
    username: config.opencloud.username,
}), config.mcp.maxFileSize);

export default openCloudAPIClient;
