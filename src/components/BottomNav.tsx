import { AppView } from '../types';
import { Icon } from './Icon';

interface BottomNavProps {
  currentView: AppView;
  hasPendingAlert: boolean;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { view: AppView; label: string; icon: string }[] = [
  { view: 'home', label: '首頁', icon: 'home' },
  { view: 'overview', label: '地點總覽', icon: 'location_on' },
  { view: 'add', label: '新增地點', icon: 'add_circle' },
  { view: 'reminder', label: '即時提醒', icon: 'notifications_active' },
];

export function BottomNav({ currentView, hasPendingAlert, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="主導覽列"
      className="fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-md border-t border-light-outline-variant px-gutter-sm py-1.5 shadow-sm lg:hidden"
    >
      <div className="grid grid-cols-4 items-center max-w-lg mx-auto">
        {NAV_ITEMS.map((item) => {
          const active = currentView === item.view;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                active
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span className="relative inline-flex">
                <Icon name={item.icon} className="text-[24px]" filled={active} />
                {item.view === 'reminder' && hasPendingAlert && !active && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-light-error" />
                )}
              </span>
              <span className="font-label text-[11px] leading-tight font-semibold whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
