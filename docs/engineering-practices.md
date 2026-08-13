# 工程实践借鉴溯源（Engineering Practices Borrowed）

本文档记录项目从 GitHub 优秀项目借鉴的工程实践：来源、落点、理由、以及刻意未借鉴项。改任何规范/门禁前先读本文档与 `AGENTS.md`，保持一致性。

## 参考来源

| 项目 | Stars | License | 借鉴价值 |
|---|---|---|---|
| [kogasura/racker-terminal](https://github.com/kogasura/racker-terminal) | 1 | MIT | **主范本**：Windows 专用 Claude Code 终端，技术栈与需求重合度最高；规范、测试文化、依赖清单全盘参考 |
| [bjlida/GenCode](https://github.com/bjlida/GenCode) | 2 | Apache-2.0 | 前端域模块化结构（src/modules/）、release 门禁（NSIS 避开 WiX 坑） |
| [iewnfod/lumina-terminal](https://github.com/iewnfod/lumina-terminal) | 9 | MPL-2.0 | CI 设计哲学（前后端分离、cargo check 而非 tauri build、--locked）、AGENTS.md 写法 |
| [klpod221/kerminal](https://github.com/klpod221/kerminal) | 455 | GPL-3.0 | 只参考 Rust 分层思路（commands/services/models），代码不可抄（GPL 传染） |
| [Tnze/tauri-plugin-pty](https://github.com/Tnze/tauri-plugin-pty) | 22 | 无 | 仅参考 pty 桥实现思路；无 license 不引入 |

## 借鉴清单

### 1. 门禁（CI）— `.github/workflows/ci.yml`

| 实践 | 来源 | 落点 |
|---|---|---|
| 前后端 CI 分离为两个 job | lumina（ci-backend/ci-frontend 分离） | frontend job + rust job |
| 前端 job 跑 ubuntu-latest | racker | frontend：ubuntu，tsc + eslint + vitest |
| **Windows 专用应用在 windows-latest 跑 Rust 门禁** | racker（注释：避免 Linux GTK 依赖 + Windows 特有依赖漏检） | rust job：windows-latest |
| clippy 前先 build 前端 | racker（`generate_context!` 编译期读 frontendDist） | rust job 内 `npm run build` 先行 |
| Swatinem/rust-cache 缓存 | racker / kerminal | rust job |
| concurrency cancel-in-progress | racker | workflow 级 |
| 工具链与组件由 rust-toolchain.toml 担保 | racker | rust-toolchain.toml（stable + rustfmt + clippy） |
| `cargo clippy --all-targets -- -D warnings` | racker package.json scripts | CI + npm script `lint:rs` |

未采用（说明）：lumina 的 `cargo check --locked` 细分化——我们 rust job 直接跑 clippy + test，一次到位，不再加 check 层；待编译变慢再拆分。

### 2. 编码规范

| 实践 | 来源 | 落点 |
|---|---|---|
| eslint 只做复杂度齿止，不引 recommended 规则集 | racker（注释：风格规则对既有代码噪声大；tsc 已抓类型） | eslint.config.js |
| complexity max 8 / max-depth 4 / max-params 5 / max-nested-callbacks 4 | racker | eslint.config.js |
| **clippy cognitive-complexity 与 eslint complexity 对齐为 8** | racker | src-tauri/clippy.toml |
| clippy 阈值文件（too-many-lines 100 / too-many-arguments 7） | racker | src-tauri/clippy.toml |
| clippy.toml 变更不更新 cargo 指纹的坑（需 touch/clean） | racker 注释 | clippy.toml 注释 |
| rustfmt 不锁 newline_style（Windows CRLF 会炸 fmt --check） | racker 注释 | src-tauri/rustfmt.toml |
| max_width 100 / edition 2021 | racker | src-tauri/rustfmt.toml |
| 测试文件豁免复杂度规则（覆盖分支需要） | racker | eslint.config.js ignores + clippy.toml |
| 测试与源码同目录（Foo.test.ts 相邻） | racker / GenCode | src/ 全部测试 |

### 3. 架构

| 实践 | 来源 | 落点 |
|---|---|---|
| 前端按功能域模块化 `src/modules/<domain>/{components,lib,store,index.ts}` | GenCode | src/modules/{workspace,terminal,explorer,viewer,tabs,settings,theme} |
| 后端薄：Rust 只做 pty/只读 fs/配置，UI 逻辑全在前端 | lumina AGENTS.md（"backend thin"） | AGENTS.md 架构原则 1 |
| AGENTS.md 写架构原则与强制规则 | lumina | AGENTS.md |
| 统一 tab 模型（终端|查看并存） | 需求设计（SPEC.md） | src/modules/tabs/types.ts |
| pty 桥自写（portable-pty），不引社区插件 | 调研结论（tauri-plugin-pty 无 license） | src-tauri/src/pty.rs + AGENTS.md |
| 依赖清单（xterm 全家桶 + zustand + testing-library 等） | racker package.json | package.json |

### 4. 测试

| 实践 | 来源 | 落点 |
|---|---|---|
| vitest + @testing-library/react + happy-dom | racker | vitest.config.ts |
| 冒烟渲染测试（App 挂载不崩） | racker renderSmoke.test.tsx | src/App.test.tsx |
| 外部行为测试（测 aria 可访问性而非实现） | racker 测试风格 | src/modules/tabs/TabBar.test.tsx |

### 5. Release（未启用，M4 里程碑落地）

- GenCode / kerminal 同款模板：tag `v*` 触发 tauri-action，矩阵构建
- **Windows 用 `--bundles nsis`**：GenCode 注释指出 WiX/MSI 在 GitHub runner 上失败
- Windows 签名需 trusted-signing-cli（kerminal）

## 刻意未借鉴

| 项 | 原因 |
|---|---|
| kerminal 全部代码 | GPL-3.0 传染，只可看结构 |
| tauri-plugin-pty 代码 | 无 license，法律风险 |
| covector 版本管理（tauri-plugin-pty 用） | 单应用项目不需要多 crate 版本编排 |
| Terminal-64 的功能膨胀（voice/widgets/delegation） | 与"克制"定位冲突，当反例 |
| lumina 的 HeroUI / i18n 多语言 | v1 不需要 |
