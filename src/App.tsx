import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { DesktopSidebar } from './components/DesktopSidebar';
import { Icon } from './components/Icon';
import {
  DEFAULT_LOCATIONS,
  DEFAULT_REMINDER_ARRIVE_ITEMS,
  DEFAULT_REMINDER_LEAVE_ITEMS,
  guessItemIcon,
} from './data/defaultLocations';
import { AppView, LocationRecord, ReminderAlertItem, ReminderMode } from './types';
import {
  AddLocationChecklist,
  NewLocationPayload,
} from './views/AddLocationChecklist';
import { LocationChecklistHome } from './views/LocationChecklistHome';
import { LocationReminderAlert } from './views/LocationReminderAlert';
import { LocationsOverview } from './views/LocationsOverview';

const STORAGE_KEYS = {
  locations: 'lavender_pocket_locations_v2',
  reminderLeave: 'lavender_pocket_reminder_leave_v1',
  reminderArrive: 'lavender_pocket_reminder_arrive_v1',
  activeLocation: 'lavender_pocket_active_loc_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

function formatTiming(remindOnLeave: boolean, remindOnArrive: boolean): string {
  if (remindOnLeave && remindOnArrive) return '出門前與到達時提醒';
  if (remindOnLeave) return '出門前提醒';
  if (remindOnArrive) return '到達時提醒';
  return '自訂提醒';
}

export default function App() {
  const [locations, setLocations] = useState<LocationRecord[]>(() => {
    const saved = loadFromStorage<LocationRecord[]>(STORAGE_KEYS.locations, DEFAULT_LOCATIONS);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_LOCATIONS;
  });

  const [activeLocationId, setActiveLocationId] = useState<string>(() => {
    const saved = loadFromStorage<string>(STORAGE_KEYS.activeLocation, 'school');
    return typeof saved === 'string' && saved ? saved : 'school';
  });

  const [leaveItems, setLeaveItems] = useState<ReminderAlertItem[]>(() => {
    const saved = loadFromStorage<ReminderAlertItem[]>(
      STORAGE_KEYS.reminderLeave,
      DEFAULT_REMINDER_LEAVE_ITEMS
    );
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_REMINDER_LEAVE_ITEMS;
  });

  const [arriveItems, setArriveItems] = useState<ReminderAlertItem[]>(() => {
    const saved = loadFromStorage<ReminderAlertItem[]>(
      STORAGE_KEYS.reminderArrive,
      DEFAULT_REMINDER_ARRIVE_ITEMS
    );
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_REMINDER_ARRIVE_ITEMS;
  });

  const [currentView, setCurrentView] = useState<AppView>('home');
  const [previousView, setPreviousView] = useState<AppView>('home');
  const [reminderMode, setReminderMode] = useState<ReminderMode>('leave');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.locations, JSON.stringify(locations));
    } catch {
      // Ignore storage quota errors
    }
  }, [locations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.activeLocation, JSON.stringify(activeLocationId));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeLocationId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reminderLeave, JSON.stringify(leaveItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [leaveItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reminderArrive, JSON.stringify(arriveItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [arriveItems]);

  // Ensure activeLocationId stays valid if a custom location is deleted
  useEffect(() => {
    if (!locations.some((loc) => loc.id === activeLocationId) && locations[0]) {
      setActiveLocationId(locations[0].id);
    }
  }, [locations, activeLocationId]);

  const hasPendingAlert = useMemo(() => {
    const uncheckedLeave = leaveItems.some((i) => !i.checked);
    const uncheckedArrive = arriveItems.some((i) => !i.checked);
    return uncheckedLeave || uncheckedArrive;
  }, [leaveItems, arriveItems]);

  const navigate = useCallback(
    (nextView: AppView, opts?: { reminderMode?: ReminderMode }) => {
      if (opts?.reminderMode) {
        setReminderMode(opts.reminderMode);
      }
      if (nextView !== currentView) {
        setPreviousView(currentView);
        setCurrentView(nextView);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [currentView]
  );

  const handleBack = useCallback(() => {
    const target =
      previousView !== currentView && previousView !== 'add' && previousView !== 'reminder'
        ? previousView
        : 'home';
    setCurrentView(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [previousView, currentView]);

  const handleToggleChecklistItem = useCallback((locationId: string, itemId: string) => {
    setLocations((prev) =>
      prev.map((loc) =>
        loc.id !== locationId
          ? loc
          : {
              ...loc,
              items: loc.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item
              ),
            }
      )
    );
  }, []);

  const handleCheckAll = useCallback(
    (locationId: string) => {
      setLocations((prev) =>
        prev.map((loc) =>
          loc.id !== locationId
            ? loc
            : { ...loc, items: loc.items.map((item) => ({ ...item, checked: true })) }
        )
      );
      showToast('已確認所有物品帶齊！');
    },
    [showToast]
  );

  const handleResetAll = useCallback(
    (locationId: string) => {
      setLocations((prev) =>
        prev.map((loc) =>
          loc.id !== locationId
            ? loc
            : { ...loc, items: loc.items.map((item) => ({ ...item, checked: false })) }
        )
      );
      showToast('已重設清單，準備下次出發');
    },
    [showToast]
  );

  const handleAddItemToLocation = useCallback((locationId: string, name: string) => {
    setLocations((prev) =>
      prev.map((loc) =>
        loc.id !== locationId
          ? loc
          : {
              ...loc,
              items: [
                ...loc.items,
                {
                  id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  name,
                  icon: guessItemIcon(name),
                  checked: false,
                },
              ],
            }
      )
    );
  }, []);

  const handleSaveNewLocation = useCallback(
    (payload: NewLocationPayload) => {
      const id = `custom_${Date.now()}`;
      const newLoc: LocationRecord = {
        id,
        tabLabel: payload.name.length > 5 ? payload.name.slice(0, 5) : payload.name,
        overviewTitle: payload.name,
        title: payload.name,
        prompt: `前往${payload.name}需要攜帶這些東西`,
        icon: payload.icon,
        address: payload.address,
        coordinates: payload.coordinates,
        radius: payload.radius,
        timing: formatTiming(payload.remindOnLeave, payload.remindOnArrive),
        distanceLabel: payload.radius,
        isCustom: true,
        remindOnLeave: payload.remindOnLeave,
        remindOnArrive: payload.remindOnArrive,
        items: payload.items.map((name, idx) => ({
          id: `${id}-item-${idx}`,
          name,
          icon: guessItemIcon(name),
          checked: false,
        })),
      };
      setLocations((prev) => [newLoc, ...prev]);
      setActiveLocationId(id);
      setPreviousView('overview');
      setCurrentView('overview');
      showToast(`已新增「${payload.name}」地點清單`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [showToast]
  );

  const handleDeleteLocation = useCallback(
    (locationId: string) => {
      setLocations((prev) => prev.filter((loc) => loc.id !== locationId));
      showToast('已刪除自訂地點');
    },
    [showToast]
  );

  const handleSelectLocationAndGoHome = useCallback((locationId: string) => {
    setActiveLocationId(locationId);
    setPreviousView('overview');
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleReminderItem = useCallback((mode: ReminderMode, itemId: string) => {
    const updater = (prev: ReminderAlertItem[]) =>
      prev.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item));
    if (mode === 'leave') {
      setLeaveItems(updater);
    } else {
      setArriveItems(updater);
    }
  }, []);

  const handleConfirmAllReminder = useCallback(
    (mode: ReminderMode) => {
      const updater = (prev: ReminderAlertItem[]) =>
        prev.map((item) => ({ ...item, checked: true }));
      if (mode === 'leave') {
        setLeaveItems(updater);
      } else {
        setArriveItems(updater);
      }
      showToast('確認都帶齊了，祝你一路順風！');
      window.setTimeout(() => {
        setCurrentView('home');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 280);
    },
    [showToast]
  );

  const handleSnoozeReminder = useCallback(() => {
    showToast('已設定 5 分鐘後再次提醒');
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [showToast]);

  const isRootShellView = currentView === 'home' || currentView === 'overview';

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex">
      {/* Desktop Navigation Rail */}
      <DesktopSidebar
        currentView={currentView}
        locationCount={locations.length}
        hasPendingAlert={hasPendingAlert}
        onNavigate={(view) => navigate(view)}
      />

      {/* Primary Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {isRootShellView && (
          <div className="w-full max-w-lg mx-auto lg:hidden">
            <AppHeader hasPendingAlert={hasPendingAlert} onNavigate={navigate} />
          </div>
        )}

        <main
          className={`flex-1 w-full mx-auto ${
            isRootShellView
              ? 'max-w-lg lg:max-w-5xl px-page-margin pb-24 lg:px-gutter-xl lg:py-section lg:pb-section'
              : 'max-w-lg lg:max-w-5xl lg:px-gutter-xl lg:py-section'
          }`}
        >
          {currentView === 'home' && (
            <LocationChecklistHome
              locations={locations}
              activeLocationId={activeLocationId}
              onSelectLocation={setActiveLocationId}
              onToggleItem={handleToggleChecklistItem}
              onCheckAll={handleCheckAll}
              onResetAll={handleResetAll}
              onAddItemToLocation={handleAddItemToLocation}
              onNavigate={navigate}
              onNotify={showToast}
            />
          )}

          {currentView === 'overview' && (
            <LocationsOverview
              locations={locations}
              activeLocationId={activeLocationId}
              onSelectLocationAndGoHome={handleSelectLocationAndGoHome}
              onDeleteLocation={handleDeleteLocation}
              onNavigate={navigate}
            />
          )}

          {currentView === 'add' && (
            <AddLocationChecklist
              onBack={handleBack}
              onSave={handleSaveNewLocation}
              onNotify={showToast}
            />
          )}

          {currentView === 'reminder' && (
            <LocationReminderAlert
              mode={reminderMode}
              leaveItems={leaveItems}
              arriveItems={arriveItems}
              onChangeMode={setReminderMode}
              onToggleItem={handleToggleReminderItem}
              onConfirmAll={handleConfirmAllReminder}
              onSnooze={handleSnoozeReminder}
              onClose={handleBack}
            />
          )}
        </main>

        {/* Mobile Bottom Nav (only on root screens matching Stitch design) */}
        {isRootShellView && (
          <BottomNav
            currentView={currentView}
            hasPendingAlert={hasPendingAlert}
            onNavigate={(view) => navigate(view)}
          />
        )}
      </div>

      {/* Transient Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-6 z-50 animate-surface-enter pointer-events-none"
        >
          <div className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-md font-label text-label-sm font-semibold whitespace-nowrap">
            <Icon name="check_circle" className="text-accent text-title-md" filled />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
