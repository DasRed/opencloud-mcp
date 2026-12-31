export default interface SearchFacetInterface {
    buckets?: {count: number; facets?: SearchFacetInterface[]; key: string}[];
    field: string;
    metric?: string;
    value?: number;
}
