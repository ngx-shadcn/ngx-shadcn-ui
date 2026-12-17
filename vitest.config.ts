import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['projects/shadcn-ng/src/**/*.spec.ts'],
  },
});
