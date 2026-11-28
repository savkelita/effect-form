import { defineConfig } from 'tsup'

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/Annotation.ts',
    'src/Form.ts',
    'src/Locals.ts',
    'src/Path.ts',
    'src/Validation.ts',
  ],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: ['effect'],
})
