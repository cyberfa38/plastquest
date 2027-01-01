import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/api-transport.unit.test.ts"],
    testTimeout: 10_000,
  },
});
