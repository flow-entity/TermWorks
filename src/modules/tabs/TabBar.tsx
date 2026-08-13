import type { Tab } from './types';

interface TabBarProps {
  tabs: Tab[];
  activeId: string;
  onSelect: (id: string) => void;
  onClose: (id: string) => void;
}

export function TabBar({ tabs, activeId, onSelect, onClose }: TabBarProps) {
  return (
    <div
      role="tablist"
      className="flex h-9 items-stretch overflow-x-auto border-b border-neutral-800 bg-neutral-900"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <div
            key={tab.id}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(tab.id)}
            className={`flex cursor-pointer items-center gap-2 border-r border-neutral-800 px-3 text-sm ${
              active ? 'bg-neutral-800 text-neutral-100' : 'text-neutral-400 hover:bg-neutral-800/50'
            }`}
          >
            <span className="max-w-48 truncate">{tab.title}</span>
            <button
              aria-label={`close ${tab.title}`}
              onClick={(event) => {
                event.stopPropagation();
                onClose(tab.id);
              }}
              className="rounded px-1 hover:bg-neutral-700"
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
