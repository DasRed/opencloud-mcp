import ToolGroupEnum from '@/enum/ToolGroupEnum';
import type SearchAggregationInterface from '@/model/SearchAggregationInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import MCPTool from '@/service/mcp/MCPTool';
import SearchQueryBuilder from '@/service/SearchQueryBuilder';
import {z, type ZodType} from 'zod';

// two levels are enough for every question so far, e.g. the size per type and tag
const AGGREGATION_LEAF = z.object({
    descending:    z.boolean().optional(),
    field:         z.string().min(1),
    metric:        z.enum(['avg', 'max', 'min', 'sum']).optional(),
    minimum_count: z.number().int().min(1).optional(),
    ranges:        z.array(z.object({from: z.string().optional(), to: z.string().optional()})).optional(),
    size:          z.number().int().min(1).max(1000).optional(),
    sort_by:       z.enum(['count', 'keyAsNumber', 'keyAsString']).optional(),
});

const AGGREGATION = AGGREGATION_LEAF.extend({sub_aggregations: z.array(AGGREGATION_LEAF).optional()});

export default class MCPToolSearch extends MCPTool {
    get description(): string {
        return 'Search files and folders in one or all spaces by words, folder, tags, type, date, size or KQL. Without full text extraction (Apache Tika) in OpenCloud only names and metadata are found. New files appear with a short delay. Aggregations count or measure over everything that matches';
    }

    get group(): ToolGroupEnum {
        return ToolGroupEnum.SEARCH;
    }

    get inputSchema(): Record<string, ZodType> {
        return {
            query:           z.string().optional().describe('Words in the name or, if OpenCloud extracts it, in the text'),
            space:           z.string().optional().describe('Name or ID of the space, default are all spaces'),
            folder:          z.string().optional().describe('Only below this folder'),
            tags:            z.array(z.string().min(1)).optional().describe('Only with all of these tags'),
            type:            z.string().optional().describe('archive, audio, document, file, folder, image, pdf, presentation, spreadsheet, video or a MIME type like image/*'),
            modified_after:  z.iso.datetime({offset: true}).optional().describe('Changed after this time'),
            modified_before: z.iso.datetime({offset: true}).optional().describe('Changed before this time'),
            larger_than:     z.number().int().min(0).optional().describe('Larger than this size in bytes'),
            smaller_than:    z.number().int().min(1).optional().describe('Smaller than this size in bytes'),
            favorites:       z.boolean().default(false).describe('Only favorites'),
            kql:             z.string().optional().describe('Additional query in KQL, the query language of OpenCloud, e.g. name:"*.md" OR tag:todo'),
            sort_by:         z.string().optional().describe('name, size, mimeType, lastModifiedDateTime or a detail like photo.takenDateTime'),
            descending:      z.boolean().default(false).describe('Reverse the order'),
            limit:           z.number().int().min(0).max(200).default(25).describe('Maximum number of hits'),
            offset:          z.number().int().min(0).default(0).describe('Skip this many hits'),
            aggregations:    z.array(AGGREGATION).optional().describe('Counts per value of a field, e.g. {"field": "mimeType"}, ranges, or a metric over a number like {"field": "size", "metric": "sum"}'),
        };
    }

    get name(): string {
        return 'search';
    }

    get readOnly(): boolean {
        return true;
    }

    get title(): string {
        return 'Search';
    }

    protected async execute(args: Record<string, unknown>): Promise<unknown> {
        const spaces       = await this.client.space.getSpaces();
        const aggregations = args.aggregations as SearchAggregationInterface[] | undefined;
        const kql          = SearchQueryBuilder.build({
            favorites:      args.favorites as boolean,
            folder:         args.folder as string | undefined,
            kql:            args.kql as string | undefined,
            largerThan:     args.larger_than as number | undefined,
            modifiedAfter:  args.modified_after as string | undefined,
            modifiedBefore: args.modified_before as string | undefined,
            query:          args.query as string | undefined,
            smallerThan:    args.smaller_than as number | undefined,
            tags:           args.tags as string[] | undefined,
            type:           args.type as string | undefined,
        });

        if (kql === '' && aggregations === undefined) {
            throw new OpenCloudExceptionInvalidInput('Pass at least one thing to search for');
        }

        return this.client.search.search({
            aggregations,
            descending: args.descending as boolean,
            // aggregations alone cover every file
            kql:        kql === '' ? 'mediatype:file' : kql,
            limit:      args.limit as number,
            offset:     args.offset as number,
            sortBy:     args.sort_by as string | undefined,
            space:      args.space === undefined ? undefined : await this.client.space.find(args.space as string),
            spaces,
        });
    }
}
