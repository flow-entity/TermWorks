// pty 桥前端接口。契约与 src-tauri/src/pty.rs 保持一致（见 SPEC.md "pty 桥"）。
// M1 里程碑实现 Tauri 版本（invoke + listen），当前仅定义类型。

export interface PtySpawnOptions {
  cwd: string;
  shell: string;
  args?: string[];
}

export type PtyEvent =
  | { type: 'output'; tabId: string; bytes: Uint8Array }
  | { type: 'exit'; tabId: string; code: number };

export interface PtyBridge {
  spawn(options: PtySpawnOptions): Promise<string>;
  write(tabId: string, data: Uint8Array): Promise<void>;
  resize(tabId: string, rows: number, cols: number): Promise<void>;
  kill(tabId: string): Promise<void>;
}
