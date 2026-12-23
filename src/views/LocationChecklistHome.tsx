import { FormEvent, useState } from 'react';
import { CAMPUS_BANNER_URL } from '../data/defaultLocations';
import { AppView, LocationRecord, ReminderMode } from '../types';
import { Icon } from '../components/Icon';

interface LocationChecklistHomeProps {
  locations: LocationRecord[];
  activeLocationId: string;
  onSelectLocation: (id: string) => void;
  onToggleItem: (locationId: string, itemId: string) => void;
  onCheckAll: (locationId: string) => void;
  onResetAll: (locationId: string) => void;
  onAddItemToLocation: (locationId: string, name: string) => void;
  onNavigate: (view: AppView, opts?: { reminderMode?: ReminderMode }) => void;
  onNotify: (message: string) => void;
}

export function LocationChecklistHome({
  locations,
  activeLocationId,
  onSelectLocation,
  onToggleItem,
  onCheckAll,
  onResetAll,
  onAddItemToLocation,
  onNavigate,
  onNotify,
}: LocationChecklistHomeProps) {
  const [bannerError, setBannerError] = useState(false);
  const [showAddInput, setShowAddInput] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'locating' | 'locked'>('idle');
  const [gpsAccuracy, setGpsAccuracy] = useState<string | null>(null);

  const activeLocation =
    locations.find((loc) => loc.id === activeLocationId) ?? locations[0];

  if (!activeLocation) {
    return null;
  }

  const checkedCount = activeLocation.items.filter((i) => i.checked).length;
  const totalCount = activeLocation.items.length;
  const allChecked = totalCount > 0 && checkedCount === totalCount;
  const accuracyText = gpsAccuracy ?? activeLocation.distanceLabel ?? activeLocation.radius;
  const showBannerPhoto = Boolean(activeLocation.bannerImage && !bannerError);

  const handleQuickLocate = () => {
    if (!navigator.geolocation) {
      onNotify('此瀏覽器不支援 GPS 定位功能');
      return;
    }
    setGpsStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const acc = Math.round(pos.coords.accuracy);
        setGpsAccuracy(`${acc}m`);
        setGpsStatus('locked');
        onNotify(`已更新定位精準度：約 ${acc}m`);
      },
      () => {
        setGpsStatus('idle');
        onNotify('無法取得定位權限，目前顯示預設位置');
      },
      { timeout: 6000 }
    );
  };

  const handleQuickAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newItemName.trim();
    if (!trimmed) return;
    onAddItemToLocation(activeLocation.id, trimmed);
    setNewItemName('');
    setShowAddInput(false);
    onNotify(`已加入「${trimmed}」到${activeLocation.tabLabel}清單`);
  };

  return (
    <div className="animate-surface-enter flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-gutter-xl lg:items-start">
      {/* Main Hero Checklist Card */}
      <article className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl shadow-sm border border-light-outline-variant flex flex-col gap-gutter-md">
        {/* Location Banner Row */}
        <div className="grid grid-cols-12 gap-gutter-md items-center">
          <div className="col-span-7 flex flex-col gap-gutter-xs min-w-0">
            <div className="flex items-center gap-gutter-xs">
              <Icon name="location_on" className="text-light-primary text-title-md shrink-0" filled />
              <span className="font-label text-label-sm font-semibold text-light-on-surface-variant">
                {activeLocation.isActiveGps ? '目前 GPS 位置' : '已選取地點'}
              </span>
            </div>
            <h2 className="font-headline text-headline-md lg:text-headline-lg font-bold text-light-on-surface text-balance truncate">
              {activeLocation.title}
            </h2>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs flex-wrap">
              <button
                type="button"
                onClick={handleQuickLocate}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-1 rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <Icon name="my_location" className="text-body-md" />
                <span className="font-label text-label-sm font-semibold whitespace-nowrap">
                  {gpsStatus === 'locating'
                    ? '更新中'
                    : gpsStatus === 'locked'
                    ? '已定位'
                    : '定位中'}
                </span>
              </button>
              <span className="font-mono text-mono-sm font-medium text-light-on-surface-variant tabular-nums">
                {accuracyText}
              </span>
            </div>
          </div>

          <div className="col-span-5">
            {showBannerPhoto ? (
              <img
                src={activeLocation.bannerImage || CAMPUS_BANNER_URL}
                alt={`${activeLocation.title}外觀`}
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="w-full h-24 lg:h-28 object-cover rounded-lg border border-light-outline-variant bg-light-surface-container"
              />
            ) : (
              <div className="w-full h-24 lg:h-28 rounded-lg border border-light-outline-variant bg-gradient-to-br from-light-surface-container to-light-surface-container-high flex flex-col items-center justify-center gap-1 text-light-primary">
                <Icon name={activeLocation.icon} className="text-[32px]" filled />
                <span className="font-label text-label-sm font-semibold text-light-on-surface-variant">
                  半徑 {activeLocation.radius}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Location Switcher */}
        <div
          role="tablist"
          aria-label="快速切換地點"
          className="flex items-center gap-gutter-sm overflow-x-auto pb-1 -mx-1 px-1"
        >
          {locations.map((loc) => {
            const active = loc.id === activeLocation.id;
            return (
              <button
                key={loc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSelectLocation(loc.id);
                  setShowAddInput(false);
                }}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 min-h-[36px] rounded-full font-label text-label-sm font-semibold transition-colors duration-150 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                <Icon name={loc.icon} className="text-body-md" />
                <span>{loc.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Checklist Header */}
        <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <div className="flex items-center gap-gutter-xs min-w-0">
            <Icon name="tips_and_updates" className="text-accent text-title-md shrink-0" filled />
            <span className="font-title text-title-md font-semibold text-light-on-surface truncate">
              {activeLocation.prompt}
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            {allChecked && (
              <button
                type="button"
                onClick={() => onResetAll(activeLocation.id)}
                className="font-label text-label-sm font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
              >
                重設
              </button>
            )}
            <span className="font-mono text-mono-sm font-medium text-light-primary tabular-nums">
              {checkedCount}/{totalCount}
            </span>
          </div>
        </div>

        {/* Interactive Item Checklist */}
        <div className="flex flex-col gap-gutter-sm">
          {activeLocation.items.map((item) => (
            <label
              key={item.id}
              className={`flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm min-h-[48px] rounded-md cursor-pointer transition-colors duration-150 ${
                item.checked
                  ? 'bg-light-surface-container-low border border-transparent'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => onToggleItem(activeLocation.id, item.id)}
                  className="w-5 h-5 rounded-sm border-light-outline-variant text-light-primary accent-light-primary focus:ring-light-primary shrink-0 cursor-pointer"
                />
                <Icon name={item.icon} className="text-light-primary text-title-lg shrink-0" />
                <span
                  className={`font-body text-body-lg truncate ${
                    item.checked
                      ? 'text-light-on-surface-variant line-through'
                      : 'text-light-on-surface'
                  }`}
                >
                  {item.name}
                </span>
              </div>
              <span
                className={`font-label text-label-sm font-semibold shrink-0 whitespace-nowrap ${
                  item.checked ? 'text-success' : 'text-light-on-surface-variant'
                }`}
              >
                {item.checked ? '已確認' : '待確認'}
              </span>
            </label>
          ))}

          {activeLocation.items.length === 0 && (
            <div className="py-gutter-lg text-center rounded-md bg-light-surface-container-low text-light-on-surface-variant font-body text-body-md">
              此地點尚未新增物品，點下方「新增物品」開始建立清單。
            </div>
          )}

          {showAddInput && (
            <form onSubmit={handleQuickAddSubmit} className="flex items-center gap-gutter-sm pt-1">
              <input
                type="text"
                autoFocus
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder="輸入物品名稱（如：雨傘）"
                className="flex-1 min-w-0 rounded-md border border-light-primary bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary/30"
              />
              <button
                type="submit"
                className="px-gutter-md py-2 min-h-[40px] rounded-md bg-light-primary text-light-on-primary font-label text-label-sm font-semibold hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap"
              >
                加入
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddInput(false);
                  setNewItemName('');
                }}
                aria-label="取消新增"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-light-on-surface-variant hover:bg-light-surface-container transition-colors shrink-0"
              >
                <Icon name="close" className="text-title-md" />
              </button>
            </form>
          )}
        </div>

        {/* Quick Action Buttons */}
        <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => setShowAddInput((v) => !v)}
            className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 min-h-[44px] rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="add" className="text-body-md" />
            <span className="font-label text-label-lg font-semibold">新增物品</span>
          </button>
          <button
            type="button"
            onClick={() => onCheckAll(activeLocation.id)}
            className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 min-h-[44px] rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="done_all" className="text-body-md" />
            <span className="font-label text-label-lg font-semibold">
              {allChecked ? '已全部確認' : '全部確認帶齊'}
            </span>
          </button>
        </div>
      </article>

      {/* Secondary Context Column */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
        {/* Two-Column Quick Context Row: Trigger Rules & Essentials */}
        <section className="grid grid-cols-2 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('reminder', { reminderMode: 'arrive' })}
            className="h-full text-left rounded-lg bg-light-surface-container-lowest p-gutter-md shadow-sm border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 flex flex-col justify-between gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-9 h-9 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary">
                <Icon name="notifications_active" className="text-title-lg" />
              </div>
              <Icon name="chevron_right" className="text-light-outline text-body-lg" />
            </div>
            <div>
              <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                提醒時機
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                出門前 + 到達時
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="h-full text-left rounded-lg bg-light-surface-container-lowest p-gutter-md shadow-sm border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 flex flex-col justify-between gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex items-center justify-between w-full">
              <div className="w-9 h-9 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary">
                <Icon name="key" className="text-title-lg" />
              </div>
              <Icon name="chevron_right" className="text-light-outline text-body-lg" />
            </div>
            <div>
              <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                隨身三寶
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                手機 · 錢包 · 鑰匙
              </p>
            </div>
          </button>
        </section>

        {/* Next Scheduled Destination Strip */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-gutter-xs">
              <Icon name="schedule" className="text-light-primary text-title-md" />
              <h2 className="font-title text-title-md font-semibold text-light-on-surface">
                下一個常去地點
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="font-label text-label-sm font-semibold text-light-primary hover:underline underline-offset-4 whitespace-nowrap"
            >
              查看全部
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('reminder', { reminderMode: 'leave' })}
            className="w-full text-left rounded-lg bg-light-surface-container-lowest p-gutter-md shadow-sm border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 flex items-center justify-between gap-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <div className="w-11 h-11 rounded-md bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                <Icon name="fitness_center" className="text-headline-md" />
              </div>
              <div className="min-w-0">
                <h3 className="font-title text-title-md font-semibold text-light-on-surface truncate tabular-nums">
                  健身房 · 18:30 提醒
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant truncate">
                  運動服、水壺、毛巾
                </p>
              </div>
            </div>
            <Icon name="chevron_right" className="text-light-outline shrink-0" />
          </button>
        </section>

        {/* Desktop quick overview summary */}
        <section className="hidden lg:flex flex-col gap-gutter-sm rounded-xl bg-light-surface-container-low p-gutter-lg border border-light-outline-variant">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-md font-semibold text-light-on-surface">
              快速管理
            </h3>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {locations.length} 個地點
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            系統會在離開住家或接近目的地時自動跳出物品清單，確保隨身必需品不遺漏。
          </p>
          <div className="flex items-center gap-gutter-sm pt-1">
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap"
            >
              <Icon name="add_location_alt" className="text-body-md" />
              <span>新增提醒地點</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reminder', { reminderMode: 'leave' })}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap"
            >
              <Icon name="notifications_active" className="text-body-md" />
              <span>預覽即時提醒</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
