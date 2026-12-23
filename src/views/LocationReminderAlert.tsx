import { ReminderAlertItem, ReminderMode } from '../types';
import { Icon } from '../components/Icon';

interface LocationReminderAlertProps {
  mode: ReminderMode;
  leaveItems: ReminderAlertItem[];
  arriveItems: ReminderAlertItem[];
  onChangeMode: (mode: ReminderMode) => void;
  onToggleItem: (mode: ReminderMode, itemId: string) => void;
  onConfirmAll: (mode: ReminderMode) => void;
  onSnooze: () => void;
  onClose: () => void;
}

export function LocationReminderAlert({
  mode,
  leaveItems,
  arriveItems,
  onChangeMode,
  onToggleItem,
  onConfirmAll,
  onSnooze,
  onClose,
}: LocationReminderAlertProps) {
  const isLeave = mode === 'leave';
  const items = isLeave ? leaveItems : arriveItems;
  const destinationItems = items.filter((item) => item.section === 'destination');
  const essentialItems = items.filter((item) => item.section === 'essential');
  const checkedCount = items.filter((item) => item.checked).length;

  const badgeText = isLeave ? '即將離開住家' : '已抵達中國文化大學';
  const heroIcon = isLeave ? 'fitness_center' : 'school';
  const titleText = isLeave ? '準備前往健身房嗎？' : '已到達學校附近！';
  const subtitleText = isLeave
    ? 'GPS 偵測您正準備出門，先確認以下物品都帶齊了！'
    : '提醒您核對今日上課需要的隨身物品。';
  const sectionLabel = isLeave ? '健身房專屬清單' : '學校專屬清單';

  return (
    <div className="animate-surface-enter min-h-screen lg:min-h-0 flex flex-col max-w-xl mx-auto w-full">
      {/* Focused Reminder Top Bar */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md lg:px-0 lg:pt-0 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
            <Icon name="notifications_active" className="text-body-md" filled />
            <span className="font-label text-label-sm font-semibold whitespace-nowrap">
              {badgeText}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="關閉提醒"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary shadow-sm border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Icon name="close" className="text-title-lg" />
        </button>
      </header>

      {/* Main Focused Reminder Content */}
      <div className="flex-1 px-page-margin pb-8 lg:px-0 flex flex-col gap-gutter-lg justify-between">
        <div className="flex flex-col gap-gutter-lg">
          {/* Trigger Context Mode Switcher */}
          <div
            role="tablist"
            aria-label="切換提醒情境"
            className="grid grid-cols-2 gap-gutter-sm p-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isLeave}
              onClick={() => onChangeMode('leave')}
              className={`py-2 min-h-[40px] rounded-full font-label text-label-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isLeave
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              出門前提醒
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isLeave}
              onClick={() => onChangeMode('arrive')}
              className={`py-2 min-h-[40px] rounded-full font-label text-label-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                !isLeave
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              到達時提醒
            </button>
          </div>

          {/* Hero Reminder Card */}
          <article className="rounded-xl bg-light-surface-container-lowest p-gutter-xl shadow-sm border border-light-outline-variant flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-xl bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                <Icon name={heroIcon} className="text-display-lg" filled />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h1 className="font-headline text-headline-md lg:text-headline-lg font-bold text-light-on-surface text-balance">
                  {titleText}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {subtitleText}
                </p>
              </div>
            </div>

            {/* Destination Specific Items */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg font-semibold text-light-primary">
                  {sectionLabel}
                </span>
                <span className="font-mono text-mono-sm font-medium text-light-on-surface-variant tabular-nums">
                  {checkedCount}/{items.length}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {destinationItems.map((item) => (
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
                        onChange={() => onToggleItem(mode, item.id)}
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
                  </label>
                ))}

                {/* Daily Essentials */}
                <div className="pt-gutter-xs">
                  <span className="font-label text-label-sm font-semibold text-light-on-surface-variant">
                    隨身重要物品
                  </span>
                </div>

                {essentialItems.map((item) => (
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
                        onChange={() => onToggleItem(mode, item.id)}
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
                  </label>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Bottom Action Buttons */}
        <div className="flex flex-col gap-gutter-sm pt-gutter-md">
          <button
            type="button"
            onClick={() => onConfirmAll(mode)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 min-h-[48px] rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="done_all" className="text-title-md" />
            <span className="font-label text-label-lg font-semibold">確認都帶齊了，出發！</span>
          </button>

          <button
            type="button"
            onClick={onSnooze}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 min-h-[48px] rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="snooze" className="text-title-md" />
            <span className="font-label text-label-lg font-semibold">5 分鐘後再提醒我</span>
          </button>
        </div>
      </div>
    </div>
  );
}
