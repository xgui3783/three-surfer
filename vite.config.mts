import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/main.ts'),
      name: 'ThreeSurfer',
      formats: ['umd'],
      fileName: () => 'bundle.js',
    },
    // bundle three (and all deps) into the output, preserving the
    // self-contained UMD bundle the old rollup build produced.
    emptyOutDir: true,
  },
})
