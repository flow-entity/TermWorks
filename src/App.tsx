import { useState } from 'react';
import { TabBar } from './modules/tabs/TabBar';
import type { Tab } from './modules/tabs/types';

const INITIAL_TABS: Tab[] = [
  { id: 't1', kind: 'terminal', title: 'pwsh', cwd: 'C:/', shell: 'pwsh' },
];

function App() {
  const [tabs, setTabs] = useState<Tab[]>(INITIAL_TABS);
  const [activeId, setActiveId] = useState('t1');

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  function closeTab(id: string) {
    setTabs((prev) => prev.filter((tab) => tab.id !== id));
  }

  return (
    <div className="flex h-screen flex-col bg-neutral-950 text-neutral-200">
      <TabBar tabs={tabs} activeId={activeTab?.id ?? ''} onSelect={setActiveId} onClose={closeTab} />
      <main className="flex-1 overflow-hidden">
        {activeTab ? (
          <div className="p-4 text-sm text-neutral-500">
            {activeTab.kind === 'terminal'
              ? `终端占位（M1: pty 桥实现后在此挂载 xterm.js）— ${activeTab.cwd}`
              : `查看占位（M3: Shiki/md 渲染）— ${activeTab.path}`}
          </div>
        ) : (
          <div className="p-4 text-sm text-neutral-500">无 tab。Ctrl+Shift+T 新建终端（M2）。</div>
        )}
      </main>
    </div>
  );
}

export default App;
