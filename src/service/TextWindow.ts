import type TextWindowInterface from '@/model/TextWindowInterface';

export default class TextWindow {
    static cut(text: string, offset: number, limit: number): TextWindowInterface {
        const content = text.slice(offset, offset + limit);
        const end     = offset + content.length;

        return {
            content,
            nextOffset: end < text.length ? end : undefined,
            total:      text.length,
        };
    }
}
