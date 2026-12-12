import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    exclude: ['node_modules', 'e2e', '.worktrees/**'],
  },
  resolve: {
    // @/ エイリアスは tsconfig.json の paths から読む
    tsconfigPaths: true,
  },
})
