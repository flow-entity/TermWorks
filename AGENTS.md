# AGENTS.md — TUI 终端工作区（pi-ui）

本文件描述项目架构、设计原则与强制规则。**改动前先读**。若改动会违反下列规则，先提取/重构，不要复制粘贴第二份。

## 定位

类 Windows Terminal 的 TUI 专用终端工作区：窗口=工作区目录，多 tab 终端（Claude Code 等 TUI），左侧只读文件树，文件查看 tab（Shiki 高亮 / md 预览）。完整需求见 `SPEC.md`。

## 技术栈

| 层 | 技术 |
|---|---|
| 后端 | Rust + Tauri v2（Windows only，ConPTY） |
| PTY | `portable-pty`（自写桥，不依赖 tauri-plugin-pty） |
| 前端 | React 19 + TypeScript（strict）+ Vite |
| 终端渲染 | xterm.js v6（+ fit / webgl / web-links addon） |
| 状态 | zustand |
| 样式 | Tailwind CSS v4 |
| 测试 | vitest + @testing-library/react + happy-dom（前端）；cargo test（后端） |

## 架构原则

1. **后端薄、前端厚**：Rust 只做三件事——pty 生命周期、文件系统只读命令、配置读写。所有 UI 逻辑、状态、派生数据放前端。后端出现 UI 倾向的逻辑是坏味道。
2. **只读是硬边界**：本项目不做文件编辑。任何写文件的能力（除配置自身）不得加入。
3. **不引入社区 pty 插件**：自写 portable-pty 桥（tauri-plugin-pty 无 license、维护风险）。桥的接口契约见 SPEC.md "pty 桥"一节，改动契约先改 SPEC。
4. **前端按功能域模块化**：`src/modules/<domain>/{components,lib,store,index.ts}`，域间通过类型与 store 通信，不跨域 import 组件实现。
5. **测试与源码同目录**：`Foo.test.ts` 与 `Foo.ts` 相邻。测外部行为，不测实现细节。

## 门禁（本地与 CI 一致）

```bash
npm run build        # tsc && vite build（前端类型+打包）
npm run lint:ts      # eslint（复杂度齿止）
npm run test:run     # vitest
npm run fmt:rs:check # cargo fmt --check
npm run lint:rs      # cargo clippy --all-targets -- -D warnings
npm run test:rs      # cargo test（src-tauri 下）
```

CI（`.github/workflows/ci.yml`）：frontend job 在 ubuntu，rust job 在 **windows-latest**（Windows 专用应用，避免 Linux GTK 依赖与 Windows 特有依赖漏检）。

## 复杂度阈值（前后端对齐）

| 指标 | 阈值 |
|---|---|
| eslint `complexity` | 8 |
| clippy `cognitive-complexity-threshold` | 8 |
| eslint `max-depth` / `max-nested-callbacks` | 4 |
| eslint `max-params` | 5 |
| clippy `too-many-arguments-threshold` | 7 |
| clippy `too-many-lines-threshold` | 100 |

测试文件豁免复杂度规则（覆盖分支需要）。规则配置在 `eslint.config.js` 与 `src-tauri/clippy.toml`，改阈值两边一起改。

## 其他约定

- 注释写"为什么"，不写"是什么"。
- Windows + Git Bash 环境：路径用正斜杠；绝对路径 `C:/...`。
- 编码：ConPTY 输出可能 GBK（cmd），新会话 `chcp 65001` + 前端 decoder 兜底。
- 依赖管理：npm（package.json）/ cargo（Cargo.toml），锁文件必须提交。
