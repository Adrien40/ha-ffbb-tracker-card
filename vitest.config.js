import { defineConfig } from "vitest/config";

// Unit tests for everything in src/. The smoke test of the built bundle
// (scripts/dist.smoke.test.js) runs separately via `npm run test:dist`.
export default defineConfig({
  test: {
    include: ["src/**/*.test.js"],
  },
});
