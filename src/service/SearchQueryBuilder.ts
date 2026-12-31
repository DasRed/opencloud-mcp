import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import PathCleaner from '@/service/PathCleaner';

interface SearchQueryBuilderOptionInterface {
    favorites?: boolean;
    folder?: string;
    kql?: string;
    largerThan?: number;
    modifiedAfter?: string;
    modifiedBefore?: string;
    query?: string;
    smallerThan?: number;
    tags?: string[];
    type?: string;
}

// Builds a query in KQL, the query language of the OpenCloud search.
export default class SearchQueryBuilder {
    static build({favorites = false, folder, kql, largerThan, modifiedAfter, modifiedBefore, query, smallerThan, tags = [], type}: SearchQueryBuilderOptionInterface): string {
        const terms: string[] = [];
        const words           = SearchQueryBuilder.quote(query ?? '');

        if (words !== '') {
            terms.push(`(name:"*${words}*" OR content:"${words}")`);
        }
        if (kql !== undefined && kql.trim() !== '') {
            terms.push(`(${kql.trim()})`);
        }
        if (folder !== undefined && PathCleaner.clean(folder) !== '') {
            terms.push(`path:"./${SearchQueryBuilder.quote(PathCleaner.clean(folder))}"`);
        }
        for (const tag of tags) {
            terms.push(`tag:("${SearchQueryBuilder.quote(tag)}")`);
        }
        if (type !== undefined) {
            if (/^[a-z0-9][a-z0-9.+-]*(\/[a-z0-9.+*-]+)?$/i.test(type) === false) {
                throw new OpenCloudExceptionInvalidInput(`"${type}" is neither a kind of file nor a MIME type`);
            }

            terms.push(`mediatype:${type.toLowerCase()}`);
        }
        if (modifiedAfter !== undefined) {
            terms.push(`mtime>"${new Date(modifiedAfter).toISOString()}"`);
        }
        if (modifiedBefore !== undefined) {
            terms.push(`mtime<"${new Date(modifiedBefore).toISOString()}"`);
        }
        if (largerThan !== undefined) {
            terms.push(`size>${largerThan}`);
        }
        if (smallerThan !== undefined) {
            terms.push(`size<${smallerThan}`);
        }
        if (favorites === true) {
            terms.push('is:favorite');
        }

        return terms.join(' AND ');
    }

    protected static quote(value: string): string {
        return value.replaceAll('"', ' ').trim();
    }
}
