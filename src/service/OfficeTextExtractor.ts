import {strFromU8, unzipSync} from 'fflate';

const ENTITIES: Record<string, string> = {amp: '&', apos: '\'', gt: '>', lt: '<', quot: '"'};

// parts of the document that hold text, by file extension
const PARTS: Record<string, RegExp> = {
    docx: /^word\/(document|footnotes|header\d*|footer\d*)\.xml$/,
    odp:  /^content\.xml$/,
    ods:  /^content\.xml$/,
    odt:  /^content\.xml$/,
    pptx: /^ppt\/(slides|notesSlides)\/[^/]+\.xml$/,
    xlsx: /^xl\/(sharedStrings|workbook|worksheets\/[^/]+)\.xml$/,
};

// protects against ZIP bombs
const PART_LIMIT = 50 * 1024 * 1024;

export default class OfficeTextExtractor {
    protected static decode(text: string): string {
        return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
            if (entity.startsWith('#')) {
                const code = entity[1]?.toLowerCase() === 'x' ? Number.parseInt(entity.slice(2), 16) : Number.parseInt(entity.slice(1), 10);

                return code > 0 && code <= 0x10FFFF ? String.fromCodePoint(code) : match;
            }

            return ENTITIES[entity] ?? match;
        });
    }

    static extract(data: Uint8Array, extension: string): string {
        const pattern = PARTS[extension];
        if (pattern === undefined) {
            return '';
        }

        const files = unzipSync(data, {filter: (file) => pattern.test(file.name) && file.originalSize <= PART_LIMIT});
        const parts = Object.keys(files)
                            .sort((a, b) => a.localeCompare(b, 'en', {numeric: true}))
                            .map((name) => ({name, xml: strFromU8(files[name]!)}));

        if (extension === 'xlsx') {
            return OfficeTextExtractor.extractSheets(parts);
        }

        return parts.map((part) => OfficeTextExtractor.toText(part.xml))
                    .filter((text) => text !== '')
                    .join('\n\n');
    }

    /** one line per row with tab separated cells, a blank line between the sheets */
    protected static extractSheets(parts: {name: string; xml: string}[]): string {
        const shared = [...(parts.find((part) => part.name.endsWith('sharedStrings.xml'))?.xml ?? '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((match) => OfficeTextExtractor.toText(match[1]!));

        return parts.filter((part) => part.name.startsWith('xl/worksheets/'))
                    .map((part) => [...part.xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)]
                        .map((row) => [...row[1]!.matchAll(/<c([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)]
                            .map((cell) => {
                                const value = /<v>([\s\S]*?)<\/v>/.exec(cell[2] ?? '')?.[1] ?? '';

                                if (/ t="s"/.test(cell[1]!)) {
                                    return shared[Number(value)] ?? '';
                                }

                                return value !== '' ? OfficeTextExtractor.decode(value) : OfficeTextExtractor.toText(cell[2] ?? '');
                            })
                            .join('\t'))
                        .join('\n'))
                    .join('\n\n');
    }

    protected static toText(xml: string): string {
        const text = xml.replace(/<(w:tab|text:tab)\b[^>]*\/>/g, '\t')
                        .replace(/<(w:br|a:br|text:line-break)\b[^>]*\/>/g, '\n')
                        .replace(/<\/(w:tc|table:table-cell)>/g, '\t')
                        .replace(/<\/(w:p|a:p|text:p|text:h|table:table-row|w:tr)>/g, '\n')
                        .replace(/<[^>]+>/g, '');

        return OfficeTextExtractor.decode(text)
                                  .replace(/\n\t/g, '\t')
                                  .replace(/\n{3,}/g, '\n\n')
                                  .trim();
    }
}
