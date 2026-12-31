import type FileContentInterface from '@/model/FileContentInterface';
import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';
import OfficeTextExtractor from '@/service/OfficeTextExtractor';
import PathCleaner from '@/service/PathCleaner';
import {extractText} from 'unpdf';

const OFFICE_EXTENSIONS = ['docx', 'odp', 'ods', 'odt', 'pptx', 'xlsx'];

export default class TextExtractor {
    static async extract(path: string, {data, mimeType}: FileContentInterface): Promise<string> {
        const extension = PathCleaner.extension(path);

        if (mimeType === 'application/pdf' || extension === 'pdf') {
            const {text} = await extractText(new Uint8Array(data), {mergePages: false});
            const pages  = text.map((page) => page.trim()).join('\n\n').trim();
            if (pages === '') {
                throw new OpenCloudExceptionInvalidInput(`"${path}" is a PDF without text, probably a scan. Use preview_image to look at the first page`);
            }

            return pages;
        }
        if (OFFICE_EXTENSIONS.includes(extension)) {
            return OfficeTextExtractor.extract(data, extension);
        }

        try {
            const text = new TextDecoder('utf-8', {fatal: true}).decode(data);
            if (text.includes('\0') === false) {
                return text;
            }
        }
        catch {
            // not UTF-8
        }

        if (mimeType.startsWith('text/')) {
            return new TextDecoder('windows-1252').decode(data);
        }

        throw new OpenCloudExceptionInvalidInput(`"${path}" (${mimeType}) has no readable text. Use preview_image for images or download_file for the raw content`);
    }
}
