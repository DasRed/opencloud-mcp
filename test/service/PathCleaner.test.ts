import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import PathCleaner from '@/service/PathCleaner';
import assert from 'node:assert/strict';
import {describe, it} from 'vitest';

describe('PathCleaner', () => {
    it('normalizes slashes', () => {
        assert.equal(PathCleaner.clean('/a//b/./c/'), 'a/b/c');
        assert.equal(PathCleaner.clean('/'), '');
    });

    it('refuses to leave the space', () => {
        assert.throws(() => PathCleaner.clean('a/../../b'), OpenCloudExceptionInvalidInput);
        assert.throws(() => PathCleaner.clean('a\0b'), OpenCloudExceptionInvalidInput);
        assert.equal(PathCleaner.clean('a..b/..c'), 'a..b/..c');
    });

    it('refuses the top of the space where a file is needed', () => {
        assert.throws(() => PathCleaner.required('/'), OpenCloudExceptionInvalidInput);
    });

    it('encodes every special character but the slash', () => {
        assert.equal(PathCleaner.encode('ä & b/100% #1?:x.md'), '%C3%A4%20%26%20b/100%25%20%231%3F%3Ax.md');
    });

    it('takes paths apart', () => {
        assert.equal(PathCleaner.parent('a/b/c.TXT'), 'a/b');
        assert.equal(PathCleaner.parent('c.txt'), '');
        assert.equal(PathCleaner.name('a/b/c.TXT'), 'c.TXT');
        assert.equal(PathCleaner.extension('a.b/c.TXT'), 'txt');
        assert.equal(PathCleaner.extension('a.b/c'), '');
    });
});
