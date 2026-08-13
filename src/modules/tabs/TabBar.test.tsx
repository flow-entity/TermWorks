import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TabBar } from './TabBar';
import type { Tab } from './types';

const tabs: Tab[] = [
  { id: 't1', kind: 'terminal', title: 'pwsh', cwd: 'C:/', shell: 'pwsh' },
  { id: 't2', kind: 'viewer', title: 'README.md', path: 'C:/README.md' },
];

describe('TabBar', () => {
  it('渲染全部 tab 标题，激活项有 aria-selected', () => {
    render(<TabBar tabs={tabs} activeId="t1" onSelect={() => {}} onClose={() => {}} />);
    expect(screen.getByText('pwsh')).toBeTruthy();
    expect(screen.getByText('README.md')).toBeTruthy();
    expect(screen.getByRole('tab', { selected: true }).textContent).toContain('pwsh');
  });

  it('点击 tab 触发 onSelect', () => {
    const onSelect = vi.fn();
    render(<TabBar tabs={tabs} activeId="t1" onSelect={onSelect} onClose={() => {}} />);
    fireEvent.click(screen.getByText('README.md'));
    expect(onSelect).toHaveBeenCalledWith('t2');
  });

  it('点击关闭按钮触发 onClose 且不触发 onSelect', () => {
    const onSelect = vi.fn();
    const onClose = vi.fn();
    render(<TabBar tabs={tabs} activeId="t1" onSelect={onSelect} onClose={onClose} />);
    fireEvent.click(screen.getByLabelText('close pwsh'));
    expect(onClose).toHaveBeenCalledWith('t1');
    expect(onSelect).not.toHaveBeenCalled();
  });
});
