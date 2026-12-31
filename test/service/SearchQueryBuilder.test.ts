import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import SearchQueryBuilder from '@/service/SearchQueryBuilder';
import assert from 'node:assert/strict';
import {describe, it} from 'vitest';

describe('SearchQueryBuilder', () => {
    it('joins all filters', () => {
        const query = SearchQueryBuilder.build({favorites: true, folder: '/Steuer/2024/', kql: 'a OR b', largerThan: 10, modifiedAfter: '2026-01-01T00:00:00+01:00', query: 'rechnung', smallerThan: 20, tags: ['x', 'y'], type: 'PDF'});

        assert.equal(query, '(name:"*rechnung*" OR content:"rechnung") AND (a OR b) AND path:"./Steuer/2024" AND tag:("x") AND tag:("y") AND mediatype:pdf AND mtime>"2025-12-31T23:00:00.000Z" AND size>10 AND size<20 AND is:favorite');
    });

    it('is empty without filters', () => {
        assert.equal(SearchQueryBuilder.build({folder: '/', query: ' '}), '');
    });

    it('does not let a quote end the value', () => {
        assert.equal(SearchQueryBuilder.build({tags: ['a") OR name:("b']}), 'tag:("a ) OR name:( b")');
    });

    it('refuses something that is no type', () => {
        assert.throws(() => SearchQueryBuilder.build({type: 'pdf OR x'}), OpenCloudExceptionInvalidInput);
    });
});
