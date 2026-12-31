export default interface GraphSearchAggregationInterface {
    '@libre.graph.metric'?: {kind?: string; value?: number};
    'buckets'?: {'@libre.graph.subAggregations'?: GraphSearchAggregationInterface[]; 'count'?: number; 'key'?: string}[];
    'field'?: string;
}
