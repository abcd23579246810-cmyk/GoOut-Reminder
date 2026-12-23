import { LocationRecord, ReminderAlertItem } from '../types';

export const CAT_MASCOT_URL = '/src/assets/images/cat_mascot_1798012930382.jpg';
export const CAMPUS_BANNER_URL = '/src/assets/images/campus_banner_1798012931143.jpg';

export const DEFAULT_LOCATIONS: LocationRecord[] = [
  {
    id: 'school',
    tabLabel: '學校',
    overviewTitle: '學校｜中國文化大學',
    title: '中國文化大學',
    prompt: '到達學校需要攜帶這些東西',
    icon: 'school',
    address: '台北市士林區華岡路 55 號',
    coordinates: '25.1376° N, 121.5396° E',
    radius: '150m',
    timing: '到達時提醒',
    distanceLabel: '120m',
    isActiveGps: true,
    remindOnLeave: false,
    remindOnArrive: true,
    bannerImage: CAMPUS_BANNER_URL,
    items: [
      { id: 'school-1', icon: 'menu_book', name: '課本', checked: true },
      { id: 'school-2', icon: 'edit_note', name: '筆記本', checked: true },
      { id: 'school-3', icon: 'badge', name: '學生證', checked: false },
      { id: 'school-4', icon: 'water_bottle', name: '水壺', checked: false },
    ],
  },
  {
    id: 'gym',
    tabLabel: '健身房',
    overviewTitle: 'World Gym 健身房',
    title: 'World Gym 健身房',
    prompt: '前往健身房記得帶上這些物品',
    icon: 'fitness_center',
    address: '台北市士林區基河路 130 號',
    coordinates: '25.0897° N, 121.5241° E',
    radius: '100m',
    timing: '出門前與到達時提醒',
    distanceLabel: '2.4km',
    remindOnLeave: true,
    remindOnArrive: true,
    items: [
      { id: 'gym-1', icon: 'checkroom', name: '運動服', checked: false },
      { id: 'gym-2', icon: 'water_bottle', name: '水壺', checked: true },
      { id: 'gym-3', icon: 'dry_cleaning', name: '毛巾', checked: false },
    ],
  },
  {
    id: 'home',
    tabLabel: '出門必帶',
    overviewTitle: '家裡（出門基本清單）',
    title: '住家出發前檢查',
    prompt: '每次出門前都要確認隨身三寶',
    icon: 'home',
    address: '台北市北投區石牌路一段',
    coordinates: '25.1145° N, 121.5156° E',
    radius: '80m',
    timing: '離開住家時提醒',
    distanceLabel: '3.1km',
    remindOnLeave: true,
    remindOnArrive: false,
    items: [
      { id: 'home-1', icon: 'smartphone', name: '手機', checked: true },
      { id: 'home-2', icon: 'account_balance_wallet', name: '錢包', checked: true },
      { id: 'home-3', icon: 'key', name: '鑰匙', checked: false },
      { id: 'home-4', icon: 'credit_card', name: '悠遊卡', checked: false },
    ],
  },
  {
    id: 'library',
    tabLabel: '圖書館',
    overviewTitle: '台北市立圖書館',
    title: '台北市立圖書館',
    prompt: '到達圖書館記得帶上這些物品',
    icon: 'local_library',
    address: '台北市大安區建國南路二段 125 號',
    coordinates: '25.0294° N, 121.5356° E',
    radius: '120m',
    timing: '到達時提醒',
    distanceLabel: '6.8km',
    remindOnLeave: false,
    remindOnArrive: true,
    items: [
      { id: 'lib-1', icon: 'laptop_mac', name: '筆電', checked: false },
      { id: 'lib-2', icon: 'battery_charging_full', name: '充電器', checked: false },
      { id: 'lib-3', icon: 'headphones', name: '耳機', checked: true },
    ],
  },
];

export const DEFAULT_REMINDER_LEAVE_ITEMS: ReminderAlertItem[] = [
  { id: 'rem-leave-1', name: '運動服', icon: 'checkroom', checked: false, section: 'destination' },
  { id: 'rem-leave-2', name: '水壺', icon: 'water_bottle', checked: true, section: 'destination' },
  { id: 'rem-leave-3', name: '毛巾', icon: 'dry_cleaning', checked: false, section: 'destination' },
  { id: 'rem-leave-4', name: '錢包', icon: 'account_balance_wallet', checked: false, section: 'essential' },
  { id: 'rem-leave-5', name: '鑰匙', icon: 'key', checked: false, section: 'essential' },
];

export const DEFAULT_REMINDER_ARRIVE_ITEMS: ReminderAlertItem[] = [
  { id: 'rem-arr-1', name: '課本', icon: 'menu_book', checked: true, section: 'destination' },
  { id: 'rem-arr-2', name: '筆記本', icon: 'edit_note', checked: true, section: 'destination' },
  { id: 'rem-arr-3', name: '學生證', icon: 'badge', checked: false, section: 'destination' },
  { id: 'rem-arr-4', name: '錢包', icon: 'account_balance_wallet', checked: false, section: 'essential' },
  { id: 'rem-arr-5', name: '鑰匙', icon: 'key', checked: false, section: 'essential' },
];

export const SUGGESTED_ITEMS = ['藍牙耳機', '會員卡', '鎖頭'];

export const LOCATION_ICON_OPTIONS = [
  { id: 'place', label: '一般' },
  { id: 'fitness_center', label: '健身' },
  { id: 'school', label: '學校' },
  { id: 'work', label: '公司' },
  { id: 'local_library', label: '圖書館' },
  { id: 'local_cafe', label: '咖啡廳' },
];

export function guessItemIcon(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('水') || n.includes('壺')) return 'water_bottle';
  if (n.includes('課本') || n.includes('書')) return 'menu_book';
  if (n.includes('筆記') || n.includes('筆')) return 'edit_note';
  if (n.includes('證') || n.includes('卡')) return 'badge';
  if (n.includes('運動') || n.includes('衣') || n.includes('服')) return 'checkroom';
  if (n.includes('毛巾')) return 'dry_cleaning';
  if (n.includes('手機')) return 'smartphone';
  if (n.includes('錢包')) return 'account_balance_wallet';
  if (n.includes('鑰匙') || n.includes('鎖')) return 'key';
  if (n.includes('筆電') || n.includes('電腦')) return 'laptop_mac';
  if (n.includes('充電') || n.includes('行動電源')) return 'battery_charging_full';
  if (n.includes('耳機')) return 'headphones';
  if (n.includes('傘')) return 'umbrella';
  if (n.includes('鞋')) return 'steps';
  return 'check_box';
}
