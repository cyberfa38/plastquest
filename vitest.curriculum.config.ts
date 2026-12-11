import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/data/curriculumDomainRegistry.test.ts', 'src/data/progressSync.test.ts', 'src/data/xpLedger.test.ts', 'src/data/ranking.test.ts', 'tests/daily-state-xp.unit.test.ts', 'src/data/boardReadiness.test.ts'],
    environment: 'node',
    maxWorkers: 1
  }
});
