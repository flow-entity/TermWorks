import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // RTL 自动 cleanup 依赖全局 afterEach
    globals: true,
    environment: 'happy-dom',
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/vite-env.d.ts', 'src/main.tsx'],
    },
  },
});
