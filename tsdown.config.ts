import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/react-intl.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2025',
  dts: true,
  tsconfig: 'tsconfig.json',
  deps: {
    // `react-intl` is only used by the `/react-intl` entry and is not a (peer) dependency,
    // so it has to be marked as external explicitly. The app provides its own copy.
    neverBundle: ['react-intl'],
  },
})
