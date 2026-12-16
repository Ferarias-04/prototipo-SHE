import { AlertTriangle, Search, UserCheck } from 'lucide-react';
import { MainTab } from '../types';

interface BottomNavProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  hasActiveAlert?: boolean;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  hasActiveAlert = false,
}: BottomNavProps) {
  const items: Array<{
    id: MainTab;
    label: string;
    Icon: typeof Search;
  }> = [
    { id: 'search', label: 'Cerca', Icon: Search },
    { id: 'alert', label: 'Alerta', Icon: AlertTriangle },
    { id: 'status', label: 'El meu estat', Icon: UserCheck },
  ];

  return (
    <nav
      aria-label="Navegació principal"
      className="bg-white border-t border-[#E2E8F0] px-2.5 py-1.5 grid grid-cols-3 gap-1.5 shrink-0"
    >
      {items.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        const isAlertTab = id === 'alert';

        const activeStyles =
          isAlertTab && hasActiveAlert
            ? 'bg-[#C62828] text-white'
            : 'bg-[#46A38F] text-white';

        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            className="min-h-[54px] flex items-center justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-[#46A38F] cursor-pointer"
          >
            <span
              className={`relative w-full h-full min-h-[48px] px-2 py-1.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive ? activeStyles : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.85} />
              {isAlertTab && hasActiveAlert && !isActive && (
                <span className="absolute top-2 right-6 w-2 h-2 rounded-full bg-[#C62828]" />
              )}
              <span
                className={`text-[11px] whitespace-nowrap shrink-0 leading-none ${
                  isActive ? 'font-bold text-white' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
