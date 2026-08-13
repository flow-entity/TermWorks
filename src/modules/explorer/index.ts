// 文件树节点（后端 list_dir 单层返回）。目录节点懒加载：展开时才请求子层。
export interface FileEntry {
  name: string;
  path: string;
  isDir: boolean;
  isHidden: boolean;
  size: number | null;
}
