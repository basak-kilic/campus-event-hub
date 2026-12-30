import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    fileParallelism: false,
    env: {
      DATABASE_URL: "postgresql://postgres:dev@localhost:5432/events_test",
      JWT_SECRET: "test-secret",
    },
  },
});
