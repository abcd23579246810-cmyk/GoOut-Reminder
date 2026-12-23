export type AppView = 'home' | 'overview' | 'add' | 'reminder';

export type ReminderMode = 'leave' | 'arrive';

export interface ChecklistItem {
  id: string;
  name: string;
  icon: string;
  checked: boolean;
}

export interface LocationRecord {
  id: string;
  tabLabel: string;
  overviewTitle: string;
  title: string;
  prompt: string;
  icon: string;
  address: string;
  coordinates: string;
  radius: string;
  timing: string;
  distanceLabel?: string;
  isActiveGps?: boolean;
  isCustom?: boolean;
  remindOnLeave: boolean;
  remindOnArrive: boolean;
  items: ChecklistItem[];
  bannerImage?: string;
}

export interface ReminderAlertItem {
  id: string;
  name: string;
  icon: string;
  checked: boolean;
  section: 'destination' | 'essential';
}
