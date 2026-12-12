import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/free-flap-drill-engine.test.ts', 'src/data/freeFlapAtlas.test.ts'],
    environment: 'node',
    testTimeout: 10_000,
  },
});
