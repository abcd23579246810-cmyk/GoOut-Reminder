import { AppView } from '../types';
import { Icon } from './Icon';
import { MascotAvatar } from './MascotAvatar';

interface AppHeaderProps {
  hasPendingAlert: boolean;
  onNavigate: (view: AppView) => void;
}

export function AppHeader({ hasPendingAlert, onNavigate }: AppHeaderProps) {
  return (
    <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md lg:hidden">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="flex items-center gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
      >
        <MascotAvatar />
        <div className="flex flex-col">
          <div className="flex items-center gap-gutter-xs">
            <Icon name="location_on" className="text-light-primary text-title-lg" filled />
            <h1 className="font-headline text-headline-md font-bold text-light-on-surface leading-tight">
              出門提醒
            </h1>
            <Icon name="auto_awesome" className="text-accent text-title-md" filled />
          </div>
          <p className="font-label text-label-sm font-semibold text-light-on-surface-variant">
            GPS 定位 × 地點物品提醒
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('reminder')}
        aria-label="查看提醒通知"
        className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-primary shadow-sm border border-light-outline-variant hover:bg-light-surface-container active:scale-[0.97] transition-all duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <Icon name="notifications" className="text-title-lg" filled />
        {hasPendingAlert && (
          <span
            aria-label="有未確認的提醒物品"
            className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-light-error"
          />
        )}
      </button>
    </header>
  );
}
