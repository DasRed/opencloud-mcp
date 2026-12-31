import type GraphDriveItemInterface from '@/model/api/GraphDriveItemInterface';
import type GraphSearchAggregationInterface from '@/model/api/GraphSearchAggregationInterface';

export default interface GraphSearchContainerInterface {
    aggregations?: GraphSearchAggregationInterface[];
    hits?: {resource?: GraphDriveItemInterface; summary?: string}[];
    moreResultsAvailable?: boolean;
    total?: number;
}
