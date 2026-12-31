import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import TextExtractor from '@/service/TextExtractor';
import {strToU8, zipSync} from 'fflate';
import assert from 'node:assert/strict';
import {describe, it} from 'vitest';

function zip(files: Record<string, string>): Buffer {
    return Buffer.from(zipSync(Object.fromEntries(Object.entries(files).map(([name, content]) => [name, strToU8(content)]))));
}

function pdf(text: string): Buffer {
    const stream  = `BT /F1 12 Tf 20 100 Td (${text}) Tj ET`;
    const objects = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
        `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    ];

    return Buffer.from(`%PDF-1.4\n${objects.map((object, index) => `${index + 1} 0 obj\n${object}\nendobj\n`).join('')}trailer << /Root 1 0 R /Size 6 >>\n%%EOF`);
}

describe('TextExtractor', () => {
    it('reads UTF-8 whatever the MIME type is', async () => {
        assert.equal(await TextExtractor.extract('a.ts', {data: Buffer.from('größe'), mimeType: 'application/octet-stream'}), 'größe');
    });

    it('falls back to Windows-1252 for text', async () => {
        assert.equal(await TextExtractor.extract('a.txt', {data: Buffer.from([0x67, 0x72, 0xF6]), mimeType: 'text/plain'}), 'grö');
    });

    it('refuses binary files', async () => {
        await assert.rejects(TextExtractor.extract('a.bin', {data: Buffer.from([0, 1, 2]), mimeType: 'application/octet-stream'}), OpenCloudExceptionInvalidInput);
    });

    it('reads PDF files', async () => {
        assert.equal(await TextExtractor.extract('a.pdf', {data: pdf('Hello PDF'), mimeType: 'application/pdf'}), 'Hello PDF');
    });

    it('explains PDF files without text', async () => {
        await assert.rejects(TextExtractor.extract('a.pdf', {data: pdf(''), mimeType: 'application/pdf'}), /probably a scan/);
    });

    it('reads Word documents with tables and entities', async () => {
        const data = zip({'word/document.xml': '<w:body><w:p><w:r><w:t>Tom &amp; Tim &#228;</w:t></w:r></w:p><w:p><w:r><w:t>A</w:t><w:tab/><w:t>B</w:t></w:r></w:p></w:body>', 'word/styles.xml': '<x>no</x>'});

        assert.equal(await TextExtractor.extract('a.docx', {data, mimeType: 'application/octet-stream'}), 'Tom & Tim ä\nA\tB');
    });

    it('reads spreadsheets row by row', async () => {
        const data = zip({
            'xl/sharedStrings.xml':     '<sst><si><t>Name</t></si><si><t>Summe</t></si></sst>',
            'xl/worksheets/sheet1.xml': '<sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row><row r="2"><c r="A2" t="inlineStr"><is><t>x</t></is></c><c r="B2"><v>4.5</v></c></row></sheetData>',
        });

        assert.equal(await TextExtractor.extract('a.xlsx', {data, mimeType: 'application/octet-stream'}), 'Name\tSumme\nx\t4.5');
    });

    it('reads slides in their order', async () => {
        const data = zip({'ppt/slides/slide10.xml': '<a:p><a:t>zehn</a:t></a:p>', 'ppt/slides/slide2.xml': '<a:p><a:t>zwei</a:t></a:p>'});

        assert.equal(await TextExtractor.extract('a.pptx', {data, mimeType: 'application/octet-stream'}), 'zwei\n\nzehn');
    });
});
