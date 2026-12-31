import ToolGroupEnum from '@/enum/ToolGroupEnum';
import ToolFilter from '@/service/ToolFilter';
import assert from 'node:assert/strict';
import {describe, it} from 'vitest';

const OPTIONS = {admin: false, allow: [], deny: [], groups: [], readOnly: true};
const READ    = {group: ToolGroupEnum.FILES, name: 'read_file', readOnly: true};
const WRITE   = {group: ToolGroupEnum.FILES, name: 'write_file', readOnly: false};

describe('ToolFilter', () => {
    it('removes writing tools in read-only mode', () => {
        assert.equal(ToolFilter.isEnabled(READ, OPTIONS), true);
        assert.equal(ToolFilter.isEnabled(WRITE, OPTIONS), false);
        assert.equal(ToolFilter.isEnabled(WRITE, {...OPTIONS, readOnly: false}), true);
    });

    it('applies allow and deny patterns, deny wins', () => {
        assert.equal(ToolFilter.isEnabled(READ, {...OPTIONS, allow: ['list_*']}), false);
        assert.equal(ToolFilter.isEnabled(READ, {...OPTIONS, allow: ['read_*'], deny: ['*_file']}), false);
    });

    it('offers only the chosen groups', () => {
        assert.equal(ToolFilter.isEnabled(READ, {...OPTIONS, groups: ['search']}), false);
        assert.equal(ToolFilter.isEnabled(READ, {...OPTIONS, groups: ['files', 'search']}), true);
    });

    it('needs the admin switch for admin tools, a pattern is not enough', () => {
        const tool = {group: ToolGroupEnum.ADMIN, name: 'list_users', readOnly: true};

        assert.equal(ToolFilter.isEnabled(tool, {...OPTIONS, allow: ['*']}), false);
        assert.equal(ToolFilter.isEnabled(tool, {...OPTIONS, admin: true, groups: ['files']}), true);
    });
});
