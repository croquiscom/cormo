import { createRequire } from 'node:module';
import { defineConfig } from 'vitest/config';

// load the graphql file that Node.js require() loads, which @croquiscom/crary-graphql 2 (CommonJS) uses,
// so that the tests share one graphql module instance with it (vite would pick the ES module build)
const graphql = createRequire(import.meta.url).resolve('graphql');

export default defineConfig({
  resolve: {
    alias: [{ find: /^graphql$/, replacement: graphql }],
  },
  test: {
    globals: false,
    include: ['test/*/*.ts'],
    setupFiles: ['vitest.setup.ts'],
    testTimeout: 5000,
    hookTimeout: 5000,
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      reporter: ['lcov'],
      include: ['src/**/*.ts'],
    },
  },
});
