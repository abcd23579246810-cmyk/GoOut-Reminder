import { useState } from 'react';
import { AppView, LocationRecord } from '../types';
import { Icon } from '../components/Icon';

interface LocationsOverviewProps {
  locations: LocationRecord[];
  activeLocationId: string;
  onSelectLocationAndGoHome: (locationId: string) => void;
  onDeleteLocation: (locationId: string) => void;
  onNavigate: (view: AppView) => void;
}

export function LocationsOverview({
  locations,
  activeLocationId,
  onSelectLocationAndGoHome,
  onDeleteLocation,
  onNavigate,
}: LocationsOverviewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const q = searchQuery.trim().toLowerCase();
  const filteredLocations = !q
    ? locations
    : locations.filter((loc) => {
        const inTitle = loc.overviewTitle.toLowerCase().includes(q);
        const inName = loc.title.toLowerCase().includes(q);
        const inAddress = loc.address.toLowerCase().includes(q);
        const inTiming = loc.timing.toLowerCase().includes(q);
        const inItems = loc.items.some((item) => item.name.toLowerCase().includes(q));
        return inTitle || inName || inAddress || inTiming || inItems;
      });

  return (
    <div className="animate-surface-enter flex flex-col gap-gutter-lg">
      {/* Search & Add Action Header */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-md lg:text-headline-lg font-bold text-light-on-surface">
              我的地點清單
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              已設定 {locations.length} 個 GPS 提醒地點
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('add')}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 min-h-[44px] rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="add_location_alt" className="text-title-md" />
            <span className="font-label text-label-lg font-semibold">新增地點</span>
          </button>
        </div>

        <label className="w-full flex flex-col gap-gutter-xs">
          <span className="sr-only">搜尋地點或物品名稱</span>
          <div className="relative flex items-center">
            <Icon
              name="search"
              className="absolute left-gutter-md text-light-primary pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋地點或物品名稱"
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-2.5 min-h-[44px] font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
            />
          </div>
        </label>
      </section>

      {/* Saved Locations List */}
      <section className="flex flex-col gap-gutter-md lg:grid lg:grid-cols-2 lg:gap-gutter-lg">
        {filteredLocations.map((loc) => {
          const isCurrent = loc.isActiveGps || loc.id === activeLocationId;
          const isConfirmingDelete = pendingDeleteId === loc.id;
          return (
            <article
              key={loc.id}
              onClick={() => onSelectLocationAndGoHome(loc.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectLocationAndGoHome(loc.id);
                }
              }}
              role="button"
              tabIndex={0}
              className={`rounded-xl bg-light-surface-container-lowest p-gutter-lg shadow-sm border cursor-pointer transition-colors duration-150 flex flex-col gap-gutter-md text-left hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                loc.isActiveGps
                  ? 'border-light-primary'
                  : isCurrent
                  ? 'border-light-secondary-container'
                  : 'border-light-outline-variant'
              }`}
            >
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                    <Icon name={loc.icon} className="text-headline-lg" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-gutter-sm flex-wrap">
                      <h3 className="font-title text-title-md font-semibold text-light-on-surface text-balance">
                        {loc.overviewTitle}
                      </h3>
                      {loc.isActiveGps && (
                        <span className="px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm font-semibold shrink-0 whitespace-nowrap">
                          目前位置
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      半徑 {loc.radius} · {loc.timing}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {loc.isCustom && !isConfirmingDelete && (
                    <button
                      type="button"
                      aria-label={`刪除 ${loc.overviewTitle}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPendingDeleteId(loc.id);
                      }}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-outline hover:text-light-error hover:bg-light-error-container/40 transition-colors"
                    >
                      <Icon name="delete" className="text-title-md" />
                    </button>
                  )}
                  <Icon name="chevron_right" className="text-light-outline" />
                </div>
              </div>

              {isConfirmingDelete && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-light-error-container/40 border border-light-error/20"
                >
                  <span className="font-label text-label-sm font-semibold text-light-on-error-container">
                    確定刪除此地點？
                  </span>
                  <div className="flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(null)}
                      className="px-gutter-sm py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm font-semibold border border-light-outline-variant"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingDeleteId(null);
                        onDeleteLocation(loc.id);
                      }}
                      className="px-gutter-sm py-1 rounded-full bg-light-error text-light-on-error font-label text-label-sm font-semibold"
                    >
                      刪除
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-gutter-xs flex-wrap text-light-on-surface-variant font-label text-label-sm">
                {loc.items.length > 0 ? (
                  loc.items.map((item) => (
                    <span
                      key={item.id}
                      className="px-gutter-md py-1 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm font-semibold"
                    >
                      {item.name}
                    </span>
                  ))
                ) : (
                  <span className="font-body text-body-md text-light-outline">尚未設定物品</span>
                )}
              </div>
            </article>
          );
        })}

        {filteredLocations.length === 0 && (
          <div className="lg:col-span-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <Icon name="search_off" className="text-[36px] text-light-outline" />
            <p className="font-title text-title-md font-semibold text-light-on-surface">
              找不到符合「{searchQuery}」的地點或物品
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-1 px-gutter-md py-2 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm font-semibold hover:bg-light-surface-container-high transition-colors"
            >
              清除搜尋條件
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
