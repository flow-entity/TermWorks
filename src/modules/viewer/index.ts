// 查看 tab 的渲染分类：md 走预览，其余走 Shiki 高亮。
export type ViewerKind = 'code' | 'markdown';

export interface ViewerState {
  path: string;
  kind: ViewerKind;
}
