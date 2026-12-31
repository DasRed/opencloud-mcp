import type ItemInterface from '@/model/ItemInterface';
import type SearchFacetInterface from '@/model/SearchFacetInterface';

export default interface SearchResultInterface {
    facets?: SearchFacetInterface[];
    hits: ItemInterface[];
    more: boolean;
    total: number;
}
