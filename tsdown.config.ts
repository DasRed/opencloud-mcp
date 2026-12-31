import {defineConfig} from 'tsdown';

// one bundle with every dependency inside, the Docker image needs no npm install
export default defineConfig({
    clean:          true,
    deps:           {
        alwaysBundle: () => true,
        onlyBundle:   false,
    },
    dts:            false,
    entry:          {index: './src/index.ts'},
    fixedExtension: false,
    format:         ['esm'],
    platform:       'node',
    sourcemap:      false,
});
