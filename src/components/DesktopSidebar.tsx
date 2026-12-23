import { AppView } from '../types';
import { Icon } from './Icon';
import { MascotAvatar } from './MascotAvatar';

interface DesktopSidebarProps {
  currentView: AppView;
  locationCount: number;
  hasPendingAlert: boolean;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { view: AppView; label: string; icon: string }[] = [
  { view: 'home', label: '首頁', icon: 'home' },
  { view: 'overview', label: '地點總覽', icon: 'location_on' },
  { view: 'add', label: '新增地點', icon: 'add_circle' },
  { view: 'reminder', label: '即時提醒', icon: 'notifications_active' },
];

export function DesktopSidebar({
  currentView,
  locationCount,
  hasPendingAlert,
  onNavigate,
}: DesktopSidebarProps) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-light-surface-container-lowest border-r border-light-outline-variant p-gutter-xl justify-between">
      <div className="flex flex-col gap-section">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
        >
          <MascotAvatar />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-headline text-headline-md font-bold text-light-on-surface whitespace-nowrap">
                出門提醒
              </span>
              <Icon name="auto_awesome" className="text-accent text-title-md" filled />
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              GPS 定位 × 物品清單
            </span>
          </div>
        </button>

        <nav aria-label="桌面導覽列" className="flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const active = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm min-h-[44px] rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-light-surface-container text-light-primary font-semibold'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                }`}
              >
                <span className="flex items-center gap-gutter-md">
                  <Icon name={item.icon} className="text-[22px]" filled={active} />
                  <span>{item.label}</span>
                </span>
                {item.view === 'overview' && (
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {locationCount}
                  </span>
                )}
                {item.view === 'reminder' && hasPendingAlert && (
                  <span
                    aria-label="尚有未確認物品"
                    className="w-2 h-2 rounded-full bg-light-error shrink-0"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-xs text-light-on-surface-variant">
        <div className="flex items-center gap-gutter-xs font-label text-label-sm font-semibold text-light-primary">
          <Icon name="my_location" className="text-body-md" />
          <span>目前 GPS 感應中</span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant leading-snug">
          中國文化大學 · 誤差約 <span className="font-mono tabular-nums">120m</span>
        </p>
      </div>
    </aside>
  );
}
