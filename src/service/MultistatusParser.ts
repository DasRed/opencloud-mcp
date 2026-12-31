import type DAVResponseInterface from '@/model/DAVResponseInterface';
import {XMLParser} from 'fast-xml-parser';

interface MultistatusPropstatInterface {
    prop?: Record<string, unknown> | string;
    status?: string;
}

const ARRAY_TAGS = ['propstat', 'response'];

export default class MultistatusParser {
    protected static readonly parser: XMLParser = new XMLParser({
        ignoreAttributes: true,
        isArray:          (name) => ARRAY_TAGS.includes(name),
        parseTagValue:    false,
        removeNSPrefix:   true,
        transformTagName: (name) => name.toLowerCase(),
    });

    static parse(xml: string): DAVResponseInterface[] {
        const document  = MultistatusParser.parser.parse(xml) as {multistatus?: {response?: {href?: string; propstat?: MultistatusPropstatInterface[]}[]} | string};
        const responses = typeof document.multistatus === 'object' ? document.multistatus.response ?? [] : [];

        return responses.map((response) => ({
            href:       decodeURIComponent(response.href ?? ''),
            properties: MultistatusParser.toProperties(response.propstat ?? []),
        }));
    }

    protected static toProperties(propstats: MultistatusPropstatInterface[]): Record<string, unknown> {
        const found = propstats.find((propstat) => propstat.status?.includes(' 200 ') === true);

        return typeof found?.prop === 'object' ? found.prop : {};
    }
}
