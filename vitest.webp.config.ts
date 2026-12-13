import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/worker-webp-parser.test.ts"],
    environment: "node",
    testTimeout: 30_000,
  },
});
