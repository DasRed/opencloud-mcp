import type ActivityInterface from '@/model/ActivityInterface';
import type GraphActivityInterface from '@/model/api/GraphActivityInterface';
import type GraphListInterface from '@/model/api/GraphListInterface';
import type OCSNotificationInterface from '@/model/api/OCSNotificationInterface';
import type NotificationInterface from '@/model/NotificationInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import type OpenCloudItemClient from '@/service/OpenCloudItemClient';
import PathCleaner from '@/service/PathCleaner';

const NOTIFICATIONS_PATH = '/ocs/v2.php/apps/notifications/api/v1/notifications';

export default class OpenCloudActivityClient {
    protected readonly http: OpenCloudHTTPClient;
    protected readonly item: OpenCloudItemClient;

    constructor(http: OpenCloudHTTPClient, item: OpenCloudItemClient) {
        this.http = http;
        this.item = item;
    }

    async dismissNotifications(ids: string[]): Promise<void> {
        await this.http.sendJSON('DELETE', NOTIFICATIONS_PATH, {ids}, {'ocs-apirequest': 'true'}, {format: 'json'});
    }

    async getActivities(space: SpaceInterface, path: string, limit: number): Promise<ActivityInterface[]> {
        const id   = PathCleaner.clean(path) === '' ? space.id : (await this.item.getRaw(space, path)).id;
        const list = await this.http.getJSON<GraphListInterface<GraphActivityInterface>>('/graph/v1beta1/extensions/org.libregraph/activities', {
            kql: `itemid:"${id}" AND depth:-1 AND limit:${limit} AND sort:desc`,
        });

        return (list.value ?? []).map(({id: activityId, template, times}) => {
            const variables = template?.variables ?? {};

            return {
                by:      variables.user?.displayName,
                id:      activityId,
                message: (template?.message ?? '').replace(/\{([a-z]+)\}/gi, (match, key: string) => variables[key]?.displayName ?? variables[key]?.name ?? match),
                when:    times?.recordedTime,
            };
        });
    }

    async getNotifications(): Promise<NotificationInterface[]> {
        const response = await this.http.sendJSON<{ocs?: {data?: OCSNotificationInterface[] | null}}>('GET', NOTIFICATIONS_PATH, undefined, {'ocs-apirequest': 'true'}, {format: 'json'});

        return (response.ocs?.data ?? []).map((notification) => ({
            id:         notification.notification_id,
            message:    notification.message ?? '',
            object:     notification.object_id,
            objectType: notification.object_type,
            subject:    notification.subject ?? '',
            when:       notification.datetime,
        })).sort((a, b) => (b.when ?? '').localeCompare(a.when ?? ''));
    }
}
