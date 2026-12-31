import BearerTokenValidator from '@/service/BearerTokenValidator';
import assert from 'node:assert/strict';
import {describe, it} from 'vitest';

describe('BearerTokenValidator', () => {
    it('accepts everything without a configured token', () => {
        assert.equal(BearerTokenValidator.isValid(undefined, ''), true);
    });

    it('compares the token', () => {
        assert.equal(BearerTokenValidator.isValid('Bearer secret', 'secret'), true);
        assert.equal(BearerTokenValidator.isValid('Bearer secreT', 'secret'), false);
        assert.equal(BearerTokenValidator.isValid('Bearer', 'secret'), false);
        assert.equal(BearerTokenValidator.isValid(undefined, 'secret'), false);
    });
});
