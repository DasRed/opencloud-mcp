import ToolGroupEnum from '@/enum/ToolGroupEnum';

interface ToolFilterOptionInterface {
    admin: boolean;
    allow: string[];
    deny: string[];
    groups: string[];
    readOnly: boolean;
}

interface ToolFilterToolInterface {
    group: ToolGroupEnum;
    name: string;
    readOnly: boolean;
}

export default class ToolFilter {
    static isEnabled(tool: ToolFilterToolInterface, {admin, allow, deny, groups, readOnly}: ToolFilterOptionInterface): boolean {
        if (readOnly === true && tool.readOnly === false) {
            return false;
        }
        if (ToolFilter.isGroupEnabled(tool.group, admin, groups) === false) {
            return false;
        }
        if (allow.length > 0 && ToolFilter.matchesAny(tool.name, allow) === false) {
            return false;
        }

        return ToolFilter.matchesAny(tool.name, deny) === false;
    }

    protected static isGroupEnabled(group: ToolGroupEnum, admin: boolean, groups: string[]): boolean {
        if (group === ToolGroupEnum.ADMIN) {
            return admin;
        }

        return groups.length === 0 || groups.includes(group);
    }

    static matches(name: string, pattern: string): boolean {
        const expression = pattern.split('*')
                                  .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
                                  .join('.*');

        return new RegExp(`^${expression}$`).test(name);
    }

    static matchesAny(name: string, patterns: string[]): boolean {
        return patterns.some((pattern) => ToolFilter.matches(name, pattern));
    }
}
