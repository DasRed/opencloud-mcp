import OpenCloudExceptionInvalidInput from '@/service/exception/OpenCloudExceptionInvalidInput';

// Paths inside a space never start with a slash, the empty path is the top of the space.
export default class PathCleaner {
    static clean(path: string): string {
        const segments = path.split('/').filter((segment) => segment !== '' && segment !== '.');

        if (path.includes('\0') || segments.includes('..')) {
            throw new OpenCloudExceptionInvalidInput(`"${path}" is not a valid path inside the space`);
        }

        return segments.join('/');
    }

    static encode(path: string): string {
        return path.split('/')
                   .map((segment) => encodeURIComponent(segment))
                   .join('/');
    }

    static extension(path: string): string {
        const name = PathCleaner.name(path);

        return name.includes('.') ? name.slice(name.lastIndexOf('.') + 1).toLowerCase() : '';
    }

    static join(folder: string, name: string): string {
        return PathCleaner.clean(`${folder}/${name}`);
    }

    static name(path: string): string {
        return path.slice(path.lastIndexOf('/') + 1);
    }

    static parent(path: string): string {
        return path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '';
    }

    static required(path: string): string {
        const clean = PathCleaner.clean(path);
        if (clean === '') {
            throw new OpenCloudExceptionInvalidInput('This needs the path of a file or folder, not the top of the space');
        }

        return clean;
    }
}
