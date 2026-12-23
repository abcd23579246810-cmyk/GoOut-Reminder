import { KeyboardEvent, useState } from 'react';
import { LOCATION_ICON_OPTIONS, SUGGESTED_ITEMS } from '../data/defaultLocations';
import { Icon } from '../components/Icon';

export interface NewLocationPayload {
  name: string;
  address: string;
  coordinates: string;
  radius: string;
  icon: string;
  remindOnLeave: boolean;
  remindOnArrive: boolean;
  items: string[];
}

interface AddLocationChecklistProps {
  onBack: () => void;
  onSave: (payload: NewLocationPayload) => void;
  onNotify: (message: string) => void;
}

const RADIUS_OPTIONS = ['50m', '100m', '200m'];

export function AddLocationChecklist({
  onBack,
  onSave,
  onNotify,
}: AddLocationChecklistProps) {
  const [name, setName] = useState('健身房');
  const [address, setAddress] = useState('台北市士林區華岡路 55 號');
  const [coordinates, setCoordinates] = useState('25.1376° N, 121.5396° E');
  const [radius, setRadius] = useState('100m');
  const [icon, setIcon] = useState('fitness_center');
  const [remindOnLeave, setRemindOnLeave] = useState(true);
  const [remindOnArrive, setRemindOnArrive] = useState(true);
  const [items, setItems] = useState<string[]>(['運動服', '水壺', '毛巾']);
  const [newItemInput, setNewItemInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      onNotify('此瀏覽器不支援 GPS 定位');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lng = pos.coords.longitude.toFixed(4);
        const latDir = pos.coords.latitude >= 0 ? 'N' : 'S';
        const lngDir = pos.coords.longitude >= 0 ? 'E' : 'W';
        setCoordinates(`${Math.abs(Number(lat))}° ${latDir}, ${Math.abs(Number(lng))}° ${lngDir}`);
        setAddress('目前 GPS 定位位置');
        setLocating(false);
        onNotify('已填入目前 GPS 座標');
      },
      () => {
        setLocating(false);
        onNotify('無法取得定位權限，請手動輸入地址');
      },
      { timeout: 6000 }
    );
  };

  const addItem = (raw: string) => {
    const val = raw.trim();
    if (!val) return;
    if (items.includes(val)) {
      onNotify(`「${val}」已經在清單中`);
      return;
    }
    setItems((prev) => [...prev, val]);
    setErrorMsg(null);
  };

  const handleAddClick = () => {
    addItem(newItemInput);
    setNewItemInput('');
  };

  const handleItemKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddClick();
    }
  };

  const handleRemoveItem = (target: string) => {
    setItems((prev) => prev.filter((item) => item !== target));
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg('請先輸入地點名稱');
      return;
    }
    if (!remindOnLeave && !remindOnArrive) {
      setErrorMsg('請至少選擇一種提醒時機');
      return;
    }
    setErrorMsg(null);
    onSave({
      name: trimmedName,
      address: address.trim() || '未填寫地址',
      coordinates,
      radius,
      icon,
      remindOnLeave,
      remindOnArrive,
      items,
    });
  };

  return (
    <div className="animate-surface-enter flex flex-col min-h-[calc(100vh-1px)] lg:min-h-0">
      {/* Contextual Task Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md lg:px-0 lg:pt-0 flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface-container-lowest lg:bg-transparent">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBack}
            aria-label="返回上一頁"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary shadow-sm border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="arrow_back" className="text-title-lg" />
          </button>
          <h1 className="font-headline text-headline-md lg:text-headline-lg font-bold text-light-on-surface">
            新增地點與清單
          </h1>
        </div>
        <span className="font-label text-label-sm font-semibold text-light-primary">自訂設定</span>
      </header>

      {/* Main Form Content */}
      <div className="flex-1 px-page-margin py-gutter-lg pb-28 lg:px-0 lg:pb-gutter-xl flex flex-col gap-gutter-xl lg:grid lg:grid-cols-12 lg:gap-gutter-lg lg:items-start">
        {/* Step 1: Location Info & GPS Geofence */}
        <section className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest p-gutter-lg shadow-sm border border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <Icon name="add_location_alt" className="text-light-primary text-title-lg" filled />
            <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
              地點資訊與 GPS 範圍
            </h2>
          </div>

          <label className="w-full flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg font-semibold text-light-on-surface">
              地點名稱
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="例如：學校、健身房、公司"
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <div className="w-full flex flex-col gap-gutter-xs">
            <label
              htmlFor="gps-address-input"
              className="font-label text-label-lg font-semibold text-light-on-surface"
            >
              GPS 定位地址
            </label>
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={handleLocateMe}
                aria-label="使用目前 GPS 位置"
                title="使用目前 GPS 位置"
                className="absolute left-2 inline-flex items-center justify-center w-8 h-8 rounded-full text-light-primary hover:bg-light-surface-container transition-colors"
              >
                <Icon name="my_location" className={locating ? 'animate-spin' : ''} />
              </button>
              <input
                id="gps-address-input"
                type="search"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="輸入地址或點左側定位圖示"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-11 pr-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
            </div>
            <span className="font-mono text-mono-sm font-medium text-light-on-surface-variant tabular-nums">
              {coordinates}
            </span>
          </div>

          {/* Geofence Radius Selector */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg font-semibold text-light-on-surface">
              感應範圍半徑
            </span>
            <div className="grid grid-cols-3 gap-gutter-sm">
              {RADIUS_OPTIONS.map((r) => {
                const active = radius === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRadius(r)}
                    aria-pressed={active}
                    className={`py-2 min-h-[40px] rounded-full font-label text-label-sm font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-high'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location Icon Picker */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg font-semibold text-light-on-surface">
              地點圖示
            </span>
            <div className="flex items-center gap-gutter-sm flex-wrap">
              {LOCATION_ICON_OPTIONS.map((opt) => {
                const active = icon === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIcon(opt.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1 px-gutter-md py-1.5 min-h-[38px] rounded-full font-label text-label-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <Icon name={opt.id} className="text-body-md" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right column on desktop: Step 2 & Step 3 */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          {/* Step 2: Reminder Timing */}
          <section className="rounded-xl bg-light-surface-container-lowest p-gutter-lg shadow-sm border border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <Icon name="notifications_active" className="text-light-primary text-title-lg" filled />
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                何時發送提醒？
              </h2>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <button
                type="button"
                aria-pressed={remindOnLeave}
                onClick={() => {
                  setRemindOnLeave((v) => !v);
                  if (errorMsg) setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 min-h-[42px] rounded-full font-label text-label-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  remindOnLeave
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                <Icon name="directions_walk" className="text-body-md" />
                <span>出門前提醒</span>
              </button>

              <button
                type="button"
                aria-pressed={remindOnArrive}
                onClick={() => {
                  setRemindOnArrive((v) => !v);
                  if (errorMsg) setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 min-h-[42px] rounded-full font-label text-label-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  remindOnArrive
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                <Icon name="where_to_vote" className="text-body-md" />
                <span>到達地點時顯示</span>
              </button>
            </div>
          </section>

          {/* Step 3: Items Checklist Builder */}
          <section className="rounded-xl bg-light-surface-container-lowest p-gutter-lg shadow-sm border border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <Icon name="checklist" className="text-light-primary text-title-lg" filled />
                <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                  需要攜帶的物品
                </h2>
              </div>
              <span className="font-mono text-mono-sm font-medium text-light-primary tabular-nums">
                {items.length} 項
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <input
                type="text"
                value={newItemInput}
                onChange={(e) => setNewItemInput(e.target.value)}
                onKeyDown={handleItemKeyDown}
                placeholder="輸入物品名稱（如：運動鞋）"
                className="flex-1 min-w-0 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
              />
              <button
                type="button"
                onClick={handleAddClick}
                className="px-gutter-md py-2.5 min-h-[44px] rounded-md bg-light-surface-container text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high font-label text-label-lg font-semibold shrink-0 whitespace-nowrap transition-colors"
              >
                加入
              </button>
            </div>

            {/* Added Item Chips */}
            <div className="flex flex-wrap gap-gutter-sm">
              {items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-gutter-xs pl-gutter-md pr-gutter-sm py-1 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant"
                >
                  <span className="font-label text-label-sm font-semibold">{item}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item)}
                    aria-label={`移除 ${item}`}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-outline hover:text-light-error transition-colors"
                  >
                    <Icon name="close" className="text-body-md" />
                  </button>
                </span>
              ))}
              {items.length === 0 && (
                <span className="font-body text-body-md text-light-outline">
                  尚未加入物品，可從上方輸入或點選下方快速加入。
                </span>
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-label text-label-sm font-semibold text-light-on-surface-variant">
                常用快速加入
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {SUGGESTED_ITEMS.map((sug) => {
                  const alreadyAdded = items.includes(sug);
                  return (
                    <button
                      key={sug}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => addItem(sug)}
                      className={`px-gutter-sm py-1.5 min-h-[34px] rounded-full border font-label text-label-sm font-semibold transition-colors whitespace-nowrap ${
                        alreadyAdded
                          ? 'bg-light-surface-container-low border-light-outline-variant text-light-outline cursor-default'
                          : 'bg-light-surface-container-lowest border-light-outline-variant text-light-primary hover:bg-light-surface-container'
                      }`}
                    >
                      {alreadyAdded ? `✓ ${sug}` : `+ ${sug}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-lg bg-light-error-container px-gutter-md py-gutter-sm font-label text-label-sm font-semibold text-light-on-error-container"
            >
              {errorMsg}
            </p>
          )}

          {/* Desktop inline primary submit */}
          <div className="hidden lg:block">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 min-h-[48px] rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <Icon name="check_circle" className="text-title-md" />
              <span className="font-label text-label-lg font-semibold">儲存地點與物品清單</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Primary Submit Bar on Mobile */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-md lg:hidden">
        <div className="max-w-lg mx-auto">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 min-h-[48px] rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="check_circle" className="text-title-md" />
            <span className="font-label text-label-lg font-semibold">儲存地點與物品清單</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
