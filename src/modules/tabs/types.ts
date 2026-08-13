// 统一 tab 模型：终端 tab 挂 pty 会话，查看 tab 挂文件路径。
export interface TerminalTab {
  id: string;
  kind: 'terminal';
  title: string;
  cwd: string;
  shell: string;
}

export interface ViewerTab {
  id: string;
  kind: 'viewer';
  title: string;
  path: string;
}

export type Tab = TerminalTab | ViewerTab;
