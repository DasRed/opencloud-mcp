export default interface GraphActivityInterface {
    id: string;
    template?: {message?: string; variables?: Record<string, {displayName?: string; name?: string}>};
    times?: {recordedTime?: string};
}
