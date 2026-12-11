import { createRequire } from 'node:module';
import { defineConfig } from 'vitest/config';

// load the graphql file that Node.js resolves rather than the one vite picks ("module" for
// graphql 16, the "development" condition for graphql 17), so that the tests share one graphql
// module instance with @croquiscom/crary-graphql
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
