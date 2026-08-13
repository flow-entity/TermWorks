// ESLint 配置：只做"复杂度的齿止"，不做风格警察。
// 目的：防止函数/嵌套/参数失控。typescript-eslint 的 recommended 等
// 风格/类型安全规则集有意不引入——tsc 已抓类型问题（noUnusedLocals 等），
// 风格交给 Prettier。需要时再阶段性地加。
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';

export default tseslint.config(
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'src-tauri/**'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    // 测试为了覆盖分支会故意写长函数和多分支，豁免
    ignores: ['src/**/*.test.{ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      // 有既有代码依赖，注册以防 rule not found
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // 循环复杂度。本配置的主指标，与 src-tauri/clippy.toml 的
      // cognitive-complexity-threshold = 8 对齐。
      complexity: ['error', { max: 8 }],

      // 嵌套深度：复杂度的「可读性」补充
      'max-depth': ['error', 4],

      // 参数数量：与 clippy::too_many_arguments 对齐
      'max-params': ['error', 5],

      // 回调嵌套：useEffect 里 setTimeout 里 … 的失控
      'max-nested-callbacks': ['error', 4],
    },
  },
);
