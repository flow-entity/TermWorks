import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// 冒烟测试：App 挂载渲染不崩，tab 基本交互可用。
describe('App', () => {
  it('渲染初始终端 tab 并可关闭', () => {
    render(<App />);
    // tab 的 accessible name 包含关闭按钮文本（如 "pwsh ×"）
    expect(screen.getByRole('tab', { name: /pwsh/ })).toBeTruthy();

    fireEvent.click(screen.getByLabelText('close pwsh'));
    expect(screen.queryByRole('tab')).toBeNull();
    expect(screen.getByText(/无 tab/)).toBeTruthy();
  });
});
