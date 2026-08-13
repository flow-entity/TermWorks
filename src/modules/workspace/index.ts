// 工作区：窗口 = 一个目录。文件树以 cwd 为根，tab 从 cwd 启动 shell。
export interface Workspace {
  cwd: string;
  recentDirs: string[];
}
