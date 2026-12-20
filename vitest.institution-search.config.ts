import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/data/institutionSearch.test.ts', 'src/data/institutionDirectory.test.ts'],
    environment: 'node',
    testTimeout: 10_000,
  },
});
