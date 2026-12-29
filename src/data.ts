export type ImplStatus =
  | 'NATIVE'
  | 'MANAGED'
  | 'READ_ONLY'
  | 'URI'
  | 'APP_PREFERENCE'
  | 'UNSUPPORTED'

export const GITHUB_REPO = 'https://github.com/GXYTNL/Rudderset'
export const GITHUB_RELEASES = 'https://github.com/GXYTNL/Rudderset/releases'
export const GITHUB_LATEST = 'https://github.com/GXYTNL/Rudderset/releases/latest'
export const GITHUB_ISSUES = 'https://github.com/GXYTNL/Rudderset/issues'
export const GITHUB_API_LATEST = 'https://api.github.com/repos/GXYTNL/Rudderset/releases/latest'

export const STATUS_COUNTS: {
  id: ImplStatus
  count: number
  zh: string
  en: string
  zhDesc: string
  enDesc: string
}[] = [
  {
    id: 'NATIVE',
    count: 312,
    zh: 'NATIVE 原生',
    en: 'NATIVE',
    zhDesc: '通过注册表或 Windows API 在应用内读写，并回读校验。',
    enDesc: 'Read and write in-app through the registry or Windows APIs, then verify.',
  },
  {
    id: 'MANAGED',
    count: 64,
    zh: 'MANAGED 受控',
    en: 'MANAGED',
    zhDesc: '电源计划、DNS、Win+I 接管、Windows 更新、快捷方式等受控管理流程。',
    enDesc: 'Managed flows such as power plans, DNS, Win+I takeover, Windows Update, and shortcuts.',
  },
  {
    id: 'READ_ONLY',
    count: 19,
    zh: 'READ ONLY 只读',
    en: 'READ ONLY',
    zhDesc: '只读取并显示状态，不在应用内改写。',
    enDesc: 'Read and display status only.',
  },
  {
    id: 'URI',
    count: 3,
    zh: 'URI 跳转',
    en: 'URI',
    zhDesc: '打开对应的 Windows 原生设置页：专注助手、专注时段时长、Xbox 网络。',
    enDesc: 'Opens the matching Windows Settings page: Focus assist, Focus session duration, and Xbox networking.',
  },
  {
    id: 'APP_PREFERENCE',
    count: 1,
    zh: '应用偏好',
    en: 'App preference',
    zhDesc: '仅影响 Rudderset 自身界面。',
    enDesc: 'Affects only the Rudderset interface.',
  },
  {
    id: 'UNSUPPORTED',
    count: 1,
    zh: '不适用',
    en: 'Not applicable',
    zhDesc: '当前系统或版本不适用。',
    enDesc: 'Not applicable on the current system or version.',
  },
]

export const TOTAL_SETTINGS = 400

export const CATEGORIES = [
  { zh: '系统', en: 'System', count: 87 },
  { zh: '蓝牙和设备', en: 'Bluetooth & devices', count: 43 },
  { zh: '网络和 Internet', en: 'Network & internet', count: 18 },
  { zh: '个性化', en: 'Personalization', count: 79 },
  { zh: '应用', en: 'Apps', count: 11 },
  { zh: '账户', en: 'Accounts', count: 12 },
  { zh: '时间和语言', en: 'Time & language', count: 20 },
  { zh: '游戏', en: 'Gaming', count: 10 },
  { zh: '辅助功能', en: 'Accessibility', count: 59 },
  { zh: '隐私和安全', en: 'Privacy & security', count: 40 },
  { zh: 'Windows 更新', en: 'Windows Update', count: 12 },
] as const

export interface SearchItem {
  id: string
  zh: string
  en: string
  pinyin: string
  initials: string
  categoryZh: string
  categoryEn: string
  status: ImplStatus
  descZh: string
  descEn: string
}

export const SEARCH_ITEMS: SearchItem[] = [
  {
    id: 'personalization.taskbar_alignment',
    zh: '任务栏对齐',
    en: 'Taskbar alignment',
    pinyin: 'renwulanduiqi',
    initials: 'rwldq',
    categoryZh: '个性化',
    categoryEn: 'Personalization',
    status: 'NATIVE',
    descZh: '将任务栏图标靠左或居中。输入 rwldq 即可匹配。',
    descEn: 'Align taskbar icons left or center. Type rwldq to match.',
  },
  {
    id: 'personalization.dark_mode',
    zh: '应用深色模式',
    en: 'App dark mode',
    pinyin: 'yingyongshensemoshi',
    initials: 'yysms',
    categoryZh: '个性化',
    categoryEn: 'Personalization',
    status: 'NATIVE',
    descZh: '切换 Windows 应用窗口的浅色或深色外观。',
    descEn: 'Switch app windows between light and dark appearance.',
  },
  {
    id: 'personalization.transparency',
    zh: '透明与 Mica 亚克力效果',
    en: 'Transparency and Mica',
    pinyin: 'toumingyumica',
    initials: 'tmym',
    categoryZh: '个性化',
    categoryEn: 'Personalization',
    status: 'NATIVE',
    descZh: '开启或关闭窗口与系统界面的透明效果。',
    descEn: 'Turn transparency effects for windows and the shell on or off.',
  },
  {
    id: 'system.dark_theme',
    zh: '系统深色模式',
    en: 'System dark mode',
    pinyin: 'xitongshensemoshi',
    initials: 'xtssms',
    categoryZh: '个性化',
    categoryEn: 'Personalization',
    status: 'NATIVE',
    descZh: '控制任务栏、开始菜单和系统托盘使用深色或浅色主题。',
    descEn: 'Choose a dark or light theme for the taskbar, Start, and tray.',
  },
  {
    id: 'search.alt_tab',
    zh: 'Alt+Tab 显示内容',
    en: 'Alt+Tab contents',
    pinyin: 'alttabxianshineirong',
    initials: 'atxsnr',
    categoryZh: '系统',
    categoryEn: 'System',
    status: 'NATIVE',
    descZh: '选择 Alt+Tab 是否包含最近打开的窗口与标签页。',
    descEn: 'Choose whether Alt+Tab includes recent windows and tabs.',
  },
  {
    id: 'search.print_screen',
    zh: 'Print Screen 打开截图工具',
    en: 'Print Screen opens Snipping Tool',
    pinyin: 'printscreen',
    initials: 'ps',
    categoryZh: '辅助功能',
    categoryEn: 'Accessibility',
    status: 'NATIVE',
    descZh: '按下 Print Screen 时打开系统截图工具。',
    descEn: 'Open Snipping Tool when Print Screen is pressed.',
  },
  {
    id: 'devices.usb',
    zh: 'USB 设置',
    en: 'USB settings',
    pinyin: 'usbshezhi',
    initials: 'usbsz',
    categoryZh: '蓝牙和设备',
    categoryEn: 'Bluetooth & devices',
    status: 'NATIVE',
    descZh: '管理 USB 电池节约等设备相关选项。',
    descEn: 'Manage USB power and related device options.',
  },
  {
    id: 'gaming.game_mode',
    zh: '游戏模式',
    en: 'Game Mode',
    pinyin: 'youximoshi',
    initials: 'yxms',
    categoryZh: '游戏',
    categoryEn: 'Gaming',
    status: 'NATIVE',
    descZh: '开启或关闭 Windows 游戏模式。',
    descEn: 'Turn Windows Game Mode on or off.',
  },
  {
    id: 'network.dns',
    zh: '改 DNS',
    en: 'Change DNS',
    pinyin: 'gaidns',
    initials: 'gdns',
    categoryZh: '网络和 Internet',
    categoryEn: 'Network & internet',
    status: 'MANAGED',
    descZh: '通过受控流程修改 DNS，而不是只打开系统页。',
    descEn: 'Change DNS through a managed flow instead of only opening Settings.',
  },
  {
    id: 'update.pause',
    zh: '永久暂停更新',
    en: 'Pause updates indefinitely',
    pinyin: 'yongjiuzantinggengxin',
    initials: 'yjztgx',
    categoryZh: 'Windows 更新',
    categoryEn: 'Windows Update',
    status: 'MANAGED',
    descZh: '以受控管理流程处理更新暂停策略。',
    descEn: 'Handle update pause policy through a managed flow.',
  },
  {
    id: 'update.in_app',
    zh: '应用内 Windows 更新',
    en: 'In-app Windows Update',
    pinyin: 'yingyongneiwindowsgengxin',
    initials: 'yynwxgx',
    categoryZh: 'Windows 更新',
    categoryEn: 'Windows Update',
    status: 'MANAGED',
    descZh: '基于 WUA 在应用内检查、列出并安装待装更新。',
    descEn: 'Check, list, and install pending updates in-app with WUA.',
  },
  {
    id: 'integration.win_i',
    zh: '一键替代 Win11 设置',
    en: 'Replace Win+I Settings',
    pinyin: 'yijiantidai',
    initials: 'yjtd',
    categoryZh: '快捷集成',
    categoryEn: 'Integration',
    status: 'MANAGED',
    descZh: '用可逆键盘钩子接管 Win+I，关闭即卸载钩子。',
    descEn: 'Take over Win+I with a reversible keyboard hook that unloads on exit.',
  },
  {
    id: 'privacy.defender',
    zh: 'Microsoft Defender 防病毒状态',
    en: 'Microsoft Defender antivirus status',
    pinyin: 'defenderfangbingdu',
    initials: 'fbdz',
    categoryZh: '隐私和安全',
    categoryEn: 'Privacy & security',
    status: 'READ_ONLY',
    descZh: '只读取并显示实时保护与病毒库状态。',
    descEn: 'Read and display real-time protection and signature status.',
  },
  {
    id: 'devices.phone_link',
    zh: 'Phone Link 包探测',
    en: 'Phone Link package probe',
    pinyin: 'phonelink',
    initials: 'pl',
    categoryZh: '蓝牙和设备',
    categoryEn: 'Bluetooth & devices',
    status: 'READ_ONLY',
    descZh: '只读取 Phone Link / Your Phone 是否存在。',
    descEn: 'Read whether Phone Link / Your Phone is present.',
  },
  {
    id: 'system.focus_assist',
    zh: '专注助手',
    en: 'Focus assist',
    pinyin: 'zhuanzhushou',
    initials: 'zzzs',
    categoryZh: '系统',
    categoryEn: 'System',
    status: 'URI',
    descZh: '目前仍跳转到 Windows 原生设置页，不会伪装成应用内实现。',
    descEn: 'Still opens the Windows Settings page and is labeled as a jump.',
  },
  {
    id: 'system.focus_session_duration',
    zh: '专注时段时长',
    en: 'Focus session duration',
    pinyin: 'zhuanzhushidushichang',
    initials: 'zzsdsc',
    categoryZh: '系统',
    categoryEn: 'System',
    status: 'URI',
    descZh: '目前仍跳转到 Windows 原生设置页。',
    descEn: 'Currently opens the native Windows Settings page.',
  },
  {
    id: 'gaming.xbox_networking',
    zh: 'Xbox 网络',
    en: 'Xbox networking',
    pinyin: 'xboxwangluo',
    initials: 'xboxwl',
    categoryZh: '游戏',
    categoryEn: 'Gaming',
    status: 'URI',
    descZh: '目前仍跳转到 Windows 原生设置页。',
    descEn: 'Currently opens the native Windows Settings page.',
  },
  {
    id: 'app.language',
    zh: '界面语言',
    en: 'Interface language',
    pinyin: 'jiemianyuyan',
    initials: 'jmyy',
    categoryZh: '应用偏好',
    categoryEn: 'App preference',
    status: 'APP_PREFERENCE',
    descZh: '只影响 Rudderset 自身界面语言。',
    descEn: 'Changes only the Rudderset interface language.',
  },
]

export const GALLERY = [
  {
    id: 'home',
    zh: '主界面',
    en: 'Home',
    light: '/images/home-light.webp',
    dark: '/images/home-dark.webp',
    zhCap: '系统概览：分类导航、设备状态、快照与常用设置。',
    enCap: 'System overview with categories, device status, snapshots, and common settings.',
  },
  {
    id: 'search',
    zh: '智能搜索',
    en: 'Smart search',
    light: '/images/search-light.webp',
    dark: '/images/search-light.webp',
    zhCap: '离线智能搜索，支持中英文、拼音与实现方式标注。',
    enCap: 'Offline search with Chinese, English, pinyin, and implementation labels.',
  },
  {
    id: 'snapshots',
    zh: '配置快照',
    en: 'Snapshots',
    light: '/images/snapshots-light.webp',
    dark: '/images/snapshots-light.webp',
    zhCap: '带 SHA-256 完整性校验的配置快照，可与当前状态对比。',
    enCap: 'SHA-256 verified snapshots that can be compared with the current state.',
  },
  {
    id: 'integration',
    zh: '快捷集成',
    en: 'Integration',
    light: '/images/integration-light.webp',
    dark: '/images/integration-light.webp',
    zhCap: 'Win+I 接管、rudderset:// 协议与开机托盘等可逆入口。',
    enCap: 'Reversible Win+I takeover, rudderset:// protocol, and tray startup.',
  },
  {
    id: 'advanced',
    zh: '高级管理',
    en: 'Advanced',
    light: '/images/advanced-processes-dark.webp',
    dark: '/images/advanced-processes-dark.webp',
    zhCap: '高级系统管理中的实时进程列表。此界面目前提供深色截图。',
    enCap: 'Live process list in advanced system management. This view is shown in the dark theme.',
  },
] as const
