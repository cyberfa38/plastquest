import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/data/curriculumDomainRegistry.test.ts', 'src/data/progressSync.test.ts'],
    environment: 'node',
    maxWorkers: 1
  }
});
