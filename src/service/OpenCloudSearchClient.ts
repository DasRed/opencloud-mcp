import type GraphSearchAggregationInterface from '@/model/api/GraphSearchAggregationInterface';
import type GraphSearchResponseInterface from '@/model/api/GraphSearchResponseInterface';
import type SearchAggregationInterface from '@/model/SearchAggregationInterface';
import type SearchFacetInterface from '@/model/SearchFacetInterface';
import type SearchResultInterface from '@/model/SearchResultInterface';
import type SpaceInterface from '@/model/SpaceInterface';
import type OpenCloudHTTPClient from '@/service/OpenCloudHTTPClient';
import OpenCloudItemClient from '@/service/OpenCloudItemClient';

interface OpenCloudSearchClientOptionInterface {
    aggregations?: SearchAggregationInterface[];
    descending?: boolean;
    kql: string;
    limit: number;
    offset?: number;
    sortBy?: string;
    space?: SpaceInterface;
    spaces: SpaceInterface[];
}

export default class OpenCloudSearchClient {
    protected readonly http: OpenCloudHTTPClient;

    constructor(http: OpenCloudHTTPClient) {
        this.http = http;
    }

    async search({aggregations = [], descending = false, kql, limit, offset = 0, sortBy, space, spaces}: OpenCloudSearchClientOptionInterface): Promise<SearchResultInterface> {
        const response = await this.http.sendJSON<GraphSearchResponseInterface>('POST', '/graph/v1beta1/search/query', {
            requests: [{
                aggregations:   aggregations.length === 0 ? undefined : aggregations.map((aggregation) => this.toOption(aggregation)),
                entityTypes:    ['driveItem'],
                from:           offset === 0 ? undefined : offset,
                query:          {queryString: space === undefined ? kql : `scope:"${space.id}" AND (${kql})`},
                size:           limit,
                sortProperties: sortBy === undefined ? undefined : [{isDescending: descending, name: sortBy}],
            }],
        });
        const container = response.value?.[0]?.hitsContainers?.[0];

        return {
            facets: container?.aggregations?.map((aggregation) => this.toFacet(aggregation)),
            hits:   (container?.hits ?? []).flatMap(({resource}) => resource === undefined
                ? []
                : [OpenCloudItemClient.toItem(resource, spaces.find((entry) => entry.id === resource.parentReference?.driveId)?.name)]),
            more:   container?.moreResultsAvailable === true,
            total:  container?.total ?? 0,
        };
    }

    protected toFacet(aggregation: GraphSearchAggregationInterface): SearchFacetInterface {
        return {
            buckets: aggregation.buckets?.map((bucket) => ({
                count:  bucket.count ?? 0,
                facets: bucket['@libre.graph.subAggregations']?.map((entry) => this.toFacet(entry)),
                key:    bucket.key ?? '',
            })),
            field:   aggregation.field ?? '',
            metric:  aggregation['@libre.graph.metric']?.kind,
            value:   aggregation['@libre.graph.metric']?.value,
        };
    }

    protected toOption({descending, field, metric, minimum_count, ranges, size, sort_by, sub_aggregations}: SearchAggregationInterface): object {
        const defined = [descending, minimum_count, ranges, sort_by].some((value) => value !== undefined);

        return {
            '@libre.graph.metricDefinition': metric === undefined ? undefined : {kind: metric},
            '@libre.graph.subAggregations':  sub_aggregations?.map((entry) => this.toOption(entry)),
            'bucketDefinition':              metric !== undefined || defined === false ? undefined : {
                // without a definition OpenCloud sorts by count descending, with one it needs both
                isDescending: descending ?? sort_by === undefined,
                minimumCount: minimum_count,
                ranges,
                sortBy:       sort_by ?? 'count',
            },
            'field':                         field,
            'size':                          size,
        };
    }
}
