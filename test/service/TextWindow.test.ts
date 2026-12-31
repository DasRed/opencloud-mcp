import TextWindow from '@/service/TextWindow';
import assert from 'node:assert/strict';
import {describe, it} from 'vitest';

describe('TextWindow', () => {
    it('continues until the end', () => {
        assert.deepEqual(TextWindow.cut('abcdef', 0, 4), {content: 'abcd', nextOffset: 4, total: 6});
        assert.deepEqual(TextWindow.cut('abcdef', 4, 4), {content: 'ef', nextOffset: undefined, total: 6});
        assert.deepEqual(TextWindow.cut('abcdef', 9, 4), {content: '', nextOffset: undefined, total: 6});
    });
});
