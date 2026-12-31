export default interface SearchAggregationInterface {
    descending?: boolean;
    field: string;
    metric?: 'avg' | 'max' | 'min' | 'sum';
    minimum_count?: number;
    ranges?: {from?: string; to?: string}[];
    size?: number;
    sort_by?: 'count' | 'keyAsNumber' | 'keyAsString';
    sub_aggregations?: SearchAggregationInterface[];
}
