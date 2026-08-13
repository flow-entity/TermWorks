//! pty 桥：终端会话生命周期管理（portable-pty，Windows 走 ConPTY）。
//!
//! 契约（与 SPEC.md "pty 桥" 一节保持一致，改动契约先改 SPEC）：
//! - command `pty_spawn {tab_id, cwd, shell, args}` → 创建会话
//! - command `pty_write {tab_id, data}` / `pty_resize {tab_id, rows, cols}` / `pty_kill {tab_id}`
//! - event `pty-output {tab_id, bytes}` / `pty-exit {tab_id, code}`
//!
//! `pty_kill` 必须终止整棵进程树（shell + 子进程如 claude），防止孤儿进程。
//!
//! M1 里程碑实现，当前为骨架。
