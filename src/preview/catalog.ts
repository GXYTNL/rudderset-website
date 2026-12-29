export type SettingStatus = 'NATIVE' | 'MANAGED' | 'READ_ONLY' | 'URI' | 'APP_PREFERENCE'

export type ControlKind = 'toggle' | 'select' | 'readonly' | 'action'

export interface SelectOption {
  id: string
  zh: string
  en: string
}

export interface PreviewSetting {
  id: string
  category: string
  sub: string
  zh: string
  en: string
  descZh: string
  descEn: string
  keys: string[]
  riskZh: string
  riskEn: string
  status: SettingStatus
  nativeZh: string
  nativeEn: string
  kind: ControlKind
  defaultValue: string | boolean
  options?: SelectOption[]
  actionZh?: string
  actionEn?: string
}

export interface PreviewSub {
  id: string
  zh: string
  en: string
  descZh: string
  descEn: string
  count: number
}

export interface PreviewCategory {
  id: string
  zh: string
  en: string
  descZh: string
  descEn: string
  count: number
  subs: PreviewSub[]
}

function toggle(
  partial: Omit<PreviewSetting, 'kind' | 'defaultValue'> & { defaultValue?: boolean },
): PreviewSetting {
  return { kind: 'toggle', defaultValue: false, ...partial }
}

function select(
  partial: Omit<PreviewSetting, 'kind'> & { options: SelectOption[]; defaultValue: string },
): PreviewSetting {
  return { kind: 'select', ...partial }
}

function readonlySetting(
  partial: Omit<PreviewSetting, 'kind' | 'defaultValue'> & { defaultValue: string },
): PreviewSetting {
  return { kind: 'readonly', ...partial }
}

function action(
  partial: Omit<PreviewSetting, 'kind' | 'defaultValue'> & { actionZh: string; actionEn: string },
): PreviewSetting {
  return { kind: 'action', defaultValue: '', ...partial }
}

export const CATEGORIES: PreviewCategory[] = [
  {
    id: 'system',
    zh: '系统',
    en: 'System',
    descZh: '显示、声音、通知、专注、电源、存储、激活、恢复、疑难解答、剪贴板、多任务与系统信息',
    descEn: 'Display, sound, notifications, focus, power, storage, activation, recovery, and system info',
    count: 74,
    subs: [
      { id: 'display', zh: '显示', en: 'Display', descZh: '亮度、缩放、夜间模式与多显示器', descEn: 'Brightness, scale, night light, and displays', count: 13 },
      { id: 'sound', zh: '声音', en: 'Sound', descZh: '输出设备、音量与空间音效', descEn: 'Output devices, volume, and spatial sound', count: 4 },
      { id: 'notifications', zh: '通知', en: 'Notifications', descZh: '横幅、勿扰与应用通知', descEn: 'Banners, quiet hours, and app alerts', count: 8 },
      { id: 'focus', zh: '专注', en: 'Focus', descZh: '专注时段与勿扰联动', descEn: 'Focus sessions and quiet hours', count: 2 },
      { id: 'power', zh: '电源和电池', en: 'Power & battery', descZh: '屏幕、睡眠、电源按钮与电池', descEn: 'Screen, sleep, power button, and battery', count: 16 },
      { id: 'storage', zh: '存储', en: 'Storage', descZh: '存储感知、磁盘与临时文件', descEn: 'Storage Sense, disks, and temporary files', count: 8 },
      { id: 'multitask', zh: '多任务', en: 'Multitasking', descZh: '贴靠窗口、桌面与 Alt+Tab', descEn: 'Snap, desktops, and Alt+Tab', count: 6 },
      { id: 'clipboard', zh: '剪贴板', en: 'Clipboard', descZh: '剪贴板历史与跨设备同步', descEn: 'Clipboard history and sync', count: 3 },
      { id: 'activation', zh: '激活', en: 'Activation', descZh: '激活状态与产品密钥', descEn: 'Activation state and product key', count: 2 },
      { id: 'recovery', zh: '恢复', en: 'Recovery', descZh: '重置、高级启动与恢复选项', descEn: 'Reset, advanced startup, and recovery', count: 4 },
      { id: 'troubleshoot', zh: '疑难解答', en: 'Troubleshoot', descZh: '常用诊断入口', descEn: 'Common diagnostic entry points', count: 3 },
      { id: 'about', zh: '关于', en: 'About', descZh: '设备名称、规格与系统信息', descEn: 'Device name, specs, and system info', count: 5 },
    ],
  },
  {
    id: 'devices',
    zh: '蓝牙和设备',
    en: 'Bluetooth & devices',
    descZh: '蓝牙、打印机、鼠标、键盘、触摸板与 USB',
    descEn: 'Bluetooth, printers, mouse, keyboard, touchpad, and USB',
    count: 42,
    subs: [
      { id: 'bluetooth', zh: '蓝牙', en: 'Bluetooth', descZh: '蓝牙开关与已配对设备', descEn: 'Bluetooth radio and paired devices', count: 6 },
      { id: 'printers', zh: '打印机和扫描仪', en: 'Printers & scanners', descZh: '默认打印机与队列', descEn: 'Default printer and queue', count: 5 },
      { id: 'mouse', zh: '鼠标', en: 'Mouse', descZh: '主按钮、指针速度与滚动', descEn: 'Primary button, speed, and scrolling', count: 8 },
      { id: 'keyboard', zh: '键盘', en: 'Keyboard', descZh: '重复延迟与输入指示', descEn: 'Repeat delay and input indicators', count: 6 },
      { id: 'touchpad', zh: '触摸板', en: 'Touchpad', descZh: '轻触、滚动与手势', descEn: 'Tap, scroll, and gestures', count: 10 },
      { id: 'usb', zh: 'USB', en: 'USB', descZh: '连接通知与节电', descEn: 'Connection alerts and power saving', count: 7 },
    ],
  },
  {
    id: 'network',
    zh: '网络和 Internet',
    en: 'Network & internet',
    descZh: '网络适配器、DNS、代理、VPN 与连接状态',
    descEn: 'Adapters, DNS, proxy, VPN, and connection status',
    count: 16,
    subs: [
      { id: 'wlan', zh: 'WLAN', en: 'WLAN', descZh: '无线网络连接、扫描与已保存网络', descEn: 'Wi-Fi connection, scan, and saved networks', count: 5 },
      { id: 'ethernet', zh: '以太网', en: 'Ethernet', descZh: '有线连接与 IP 分配', descEn: 'Wired link and IP assignment', count: 3 },
      { id: 'proxy', zh: '代理', en: 'Proxy', descZh: '自动检测与手动代理', descEn: 'Auto detect and manual proxy', count: 3 },
      { id: 'vpn', zh: 'VPN', en: 'VPN', descZh: 'VPN 配置与连接状态', descEn: 'VPN profiles and connection state', count: 2 },
      { id: 'advanced', zh: '高级网络设置', en: 'Advanced network', descZh: 'DNS、适配器与网络重置', descEn: 'DNS, adapters, and network reset', count: 3 },
    ],
  },
  {
    id: 'personal',
    zh: '个性化',
    en: 'Personalization',
    descZh: '主题、颜色、背景、锁屏、任务栏、开始菜单与字体',
    descEn: 'Theme, color, background, lock screen, taskbar, Start, and fonts',
    count: 76,
    subs: [
      { id: 'themes', zh: '主题', en: 'Themes', descZh: '浅色、深色与跟随系统', descEn: 'Light, dark, and follow Windows', count: 8 },
      { id: 'colors', zh: '颜色', en: 'Colors', descZh: '应用模式、强调色与透明效果', descEn: 'App mode, accent, and transparency', count: 10 },
      { id: 'background', zh: '背景', en: 'Background', descZh: '桌面背景与契合方式', descEn: 'Desktop background and fit', count: 6 },
      { id: 'lock', zh: '锁屏界面', en: 'Lock screen', descZh: '锁屏背景与状态', descEn: 'Lock screen background and status', count: 7 },
      { id: 'taskbar', zh: '任务栏', en: 'Taskbar', descZh: '对齐、隐藏与系统托盘', descEn: 'Alignment, auto-hide, and tray', count: 18 },
      { id: 'start', zh: '开始', en: 'Start', descZh: '最近项目与推荐内容', descEn: 'Recent items and recommendations', count: 12 },
      { id: 'fonts', zh: '字体', en: 'Fonts', descZh: '已安装字体与预览', descEn: 'Installed fonts and preview', count: 15 },
    ],
  },
  {
    id: 'apps',
    zh: '应用',
    en: 'Apps',
    descZh: '启动项、默认应用、已安装应用与可选功能',
    descEn: 'Startup apps, defaults, installed apps, and optional features',
    count: 10,
    subs: [
      { id: 'startup', zh: '启动', en: 'Startup', descZh: '登录后自动启动的应用', descEn: 'Apps that start after sign-in', count: 4 },
      { id: 'defaults', zh: '默认应用', en: 'Default apps', descZh: '浏览器、邮件与媒体默认项', descEn: 'Browser, mail, and media defaults', count: 2 },
      { id: 'installed', zh: '已安装的应用', en: 'Installed apps', descZh: '应用列表与卸载入口', descEn: 'App list and uninstall entry', count: 2 },
      { id: 'optional', zh: '可选功能', en: 'Optional features', descZh: '系统可选组件', descEn: 'Optional system components', count: 2 },
    ],
  },
  {
    id: 'accounts',
    zh: '账户',
    en: 'Accounts',
    descZh: '账户信息、登录选项、家庭与其他用户',
    descEn: 'Account info, sign-in options, family, and other users',
    count: 12,
    subs: [
      { id: 'info', zh: '你的信息', en: 'Your info', descZh: '本地账户与显示名称', descEn: 'Local account and display name', count: 3 },
      { id: 'signin', zh: '登录选项', en: 'Sign-in options', descZh: 'PIN、密码与动态锁', descEn: 'PIN, password, and dynamic lock', count: 6 },
      { id: 'family', zh: '家庭和其他用户', en: 'Family & other users', descZh: '其他账户与来宾访问', descEn: 'Other accounts and guest access', count: 3 },
    ],
  },
  {
    id: 'time',
    zh: '时间和语言',
    en: 'Time & language',
    descZh: '日期和时间、语言和区域、输入法',
    descEn: 'Date and time, language and region, and input methods',
    count: 21,
    subs: [
      { id: 'datetime', zh: '日期和时间', en: 'Date & time', descZh: '自动时间、时区与格式', descEn: 'Automatic time, zone, and formats', count: 8 },
      { id: 'region', zh: '语言和区域', en: 'Language & region', descZh: '显示语言与区域格式', descEn: 'Display language and regional format', count: 8 },
      { id: 'typing', zh: '输入', en: 'Typing', descZh: '输入法与拼写建议', descEn: 'Input methods and spelling suggestions', count: 5 },
    ],
  },
  {
    id: 'gaming',
    zh: '游戏',
    en: 'Gaming',
    descZh: '游戏模式、Game Bar 与截图',
    descEn: 'Game Mode, Game Bar, and captures',
    count: 9,
    subs: [
      { id: 'gamemode', zh: '游戏模式', en: 'Game Mode', descZh: '为游戏优化系统资源', descEn: 'Optimize system resources for games', count: 2 },
      { id: 'gamebar', zh: 'Game Bar', en: 'Game Bar', descZh: '游戏栏快捷入口', descEn: 'Game Bar shortcut entry', count: 3 },
      { id: 'captures', zh: '截图', en: 'Captures', descZh: '录制位置与后台录制', descEn: 'Capture location and background recording', count: 4 },
    ],
  },
  {
    id: 'access',
    zh: '辅助功能',
    en: 'Accessibility',
    descZh: '视觉、文本大小、鼠标指针、听觉与键盘',
    descEn: 'Vision, text size, pointer, hearing, and keyboard',
    count: 61,
    subs: [
      { id: 'vision', zh: '视觉', en: 'Vision', descZh: '放大镜、颜色滤镜与对比度', descEn: 'Magnifier, color filters, and contrast', count: 14 },
      { id: 'textsize', zh: '文本大小', en: 'Text size', descZh: '系统文本缩放', descEn: 'System text scaling', count: 2 },
      { id: 'pointer', zh: '鼠标指针和触控', en: 'Mouse pointer & touch', descZh: '指针大小、颜色与轨迹', descEn: 'Pointer size, color, and trails', count: 10 },
      { id: 'hearing', zh: '听觉', en: 'Hearing', descZh: '单声道与视觉通知', descEn: 'Mono audio and visual alerts', count: 8 },
      { id: 'accesskeys', zh: '键盘', en: 'Keyboard', descZh: '粘滞键、筛选键与屏幕键盘', descEn: 'Sticky keys, filter keys, and on-screen keyboard', count: 12 },
    ],
  },
  {
    id: 'privacy',
    zh: '隐私和安全',
    en: 'Privacy & security',
    descZh: 'Windows 安全中心、常规隐私、权限、诊断和反馈',
    descEn: 'Windows Security, general privacy, permissions, diagnostics, and feedback',
    count: 37,
    subs: [
      { id: 'security', zh: 'Windows 安全中心', en: 'Windows Security', descZh: '防护状态只读展示', descEn: 'Read-only protection status', count: 6 },
      { id: 'general', zh: '常规', en: 'General', descZh: '广告 ID 与启动跟踪', descEn: 'Advertising ID and launch tracking', count: 8 },
      { id: 'permissions', zh: '应用权限', en: 'App permissions', descZh: '位置、相机、麦克风与通知', descEn: 'Location, camera, microphone, and notifications', count: 16 },
      { id: 'diagnostics', zh: '诊断和反馈', en: 'Diagnostics & feedback', descZh: '诊断数据与反馈频率', descEn: 'Diagnostic data and feedback frequency', count: 7 },
    ],
  },
  {
    id: 'update',
    zh: 'Windows 更新',
    en: 'Windows Update',
    descZh: '检查更新、暂停更新、更新历史与安装',
    descEn: 'Check, pause, history, and install',
    count: 12,
    subs: [
      { id: 'check', zh: '检查更新', en: 'Check for updates', descZh: '查看待安装更新并记录检查时间', descEn: 'See pending updates and remember the last check', count: 4 },
      { id: 'pause', zh: '暂停更新', en: 'Pause updates', descZh: '按时长暂停更新', descEn: 'Pause updates for a chosen period', count: 3 },
      { id: 'history', zh: '更新历史记录', en: 'Update history', descZh: '最近安装的更新', descEn: 'Recently installed updates', count: 3 },
      { id: 'install', zh: '安装更新', en: 'Install updates', descZh: '安装操作需要管理员确认', descEn: 'Install actions need administrator confirmation', count: 2 },
    ],
  },
]

export const SETTINGS: PreviewSetting[] = [
  toggle({ id: 'night', category: 'system', sub: 'display', zh: '夜间模式', en: 'Night light', descZh: '当前：关闭', descEn: 'Currently off', keys: ['夜间', '夜间模式', 'yejian', 'night', 'nightlight'], riskZh: '低风险，立即生效', riskEn: 'Low risk, applies immediately', status: 'NATIVE', nativeZh: '设置 > 系统 > 显示 > 夜间模式', nativeEn: 'Settings > System > Display > Night light' }),
  toggle({ id: 'adaptBright', category: 'system', sub: 'display', zh: '根据照明更改亮度', en: 'Change brightness with lighting', descZh: '当前：关闭', descEn: 'Currently off', keys: ['亮度', 'liangdu', 'brightness'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 显示 > 亮度', nativeEn: 'Settings > System > Display > Brightness' }),
  readonlySetting({ id: 'contentBright', category: 'system', sub: 'display', zh: '根据内容更改亮度', en: 'Change brightness with content', descZh: '内容自适应亮度由显示驱动决定，应用内仅探测，不能直接开关。', descEn: 'Content-adaptive brightness is decided by the display driver. Rudderset can only detect it.', keys: ['内容亮度', 'adaptive'], riskZh: '只读状态', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 系统 > 显示', nativeEn: 'Settings > System > Display', defaultValue: '只读状态' }),
  select({ id: 'scale', category: 'system', sub: 'display', zh: '缩放', en: 'Scale', descZh: '选择推荐缩放或自定义比例。', descEn: 'Choose the recommended scale or another ratio.', keys: ['缩放', 'suofang', 'scale'], riskZh: '更改后可能需要重新打开应用', riskEn: 'Some apps may need to reopen', status: 'NATIVE', nativeZh: '设置 > 系统 > 显示 > 缩放', nativeEn: 'Settings > System > Display > Scale', defaultValue: '125', options: [{ id: '100', zh: '100%', en: '100%' }, { id: '125', zh: '125%（推荐）', en: '125% (recommended)' }, { id: '150', zh: '150%', en: '150%' }] }),
  select({ id: 'resolution', category: 'system', sub: 'display', zh: '显示器分辨率', en: 'Display resolution', descZh: '保持当前显示模式，或切换到其他分辨率。', descEn: 'Keep the current mode or switch resolution.', keys: ['分辨率', 'fenbianlv', 'resolution', 'hdr'], riskZh: '错误分辨率可能导致画面异常', riskEn: 'A wrong resolution can distort the picture', status: 'NATIVE', nativeZh: '设置 > 系统 > 显示 > 显示器分辨率', nativeEn: 'Settings > System > Display > Resolution', defaultValue: '1920', options: [{ id: '1920', zh: '1920 × 1080（推荐）', en: '1920 × 1080 (recommended)' }, { id: '1600', zh: '1600 × 900', en: '1600 × 900' }, { id: '1280', zh: '1280 × 720', en: '1280 × 720' }] }),
  toggle({ id: 'hdr', category: 'system', sub: 'display', zh: '使用 HDR', en: 'Use HDR', descZh: '当前显示器支持时打开高动态范围。', descEn: 'Turn on HDR when the display supports it.', keys: ['hdr', '高动态'], riskZh: '部分显示器会短暂黑屏', riskEn: 'Some displays blink briefly', status: 'NATIVE', nativeZh: '设置 > 系统 > 显示 > HDR', nativeEn: 'Settings > System > Display > HDR' }),

  select({ id: 'output', category: 'system', sub: 'sound', zh: '输出设备', en: 'Output device', descZh: '选择扬声器或耳机。', descEn: 'Choose speakers or headphones.', keys: ['声音', 'shengyin', 'sound', 'speaker'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 声音', nativeEn: 'Settings > System > Sound', defaultValue: 'speakers', options: [{ id: 'speakers', zh: '扬声器', en: 'Speakers' }, { id: 'headset', zh: '耳机', en: 'Headphones' }] }),
  toggle({ id: 'spatial', category: 'system', sub: 'sound', zh: '空间音效', en: 'Spatial sound', descZh: '为支持的耳机打开空间音效。', descEn: 'Enable spatial sound for supported headphones.', keys: ['空间音效', 'spatial'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 声音 > 空间音效', nativeEn: 'Settings > System > Sound > Spatial sound' }),
  toggle({ id: 'mono', category: 'system', sub: 'sound', zh: '单声道音频', en: 'Mono audio', descZh: '将左右声道合并为单声道。', descEn: 'Combine left and right channels.', keys: ['单声道', 'mono'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 声音', nativeEn: 'Settings > System > Sound' }),

  toggle({ id: 'banners', category: 'system', sub: 'notifications', zh: '通知横幅', en: 'Notification banners', descZh: '允许应用显示横幅通知。', descEn: 'Allow apps to show banner notifications.', keys: ['通知', 'tongzhi', 'notification'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 通知', nativeEn: 'Settings > System > Notifications', defaultValue: true }),
  toggle({ id: 'dnd', category: 'system', sub: 'notifications', zh: '勿扰', en: 'Do not disturb', descZh: '开启后隐藏通知横幅。', descEn: 'Hide notification banners while on.', keys: ['勿扰', 'wurao', 'dnd'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 通知 > 勿扰', nativeEn: 'Settings > System > Notifications > Do not disturb' }),
  toggle({ id: 'lockNotify', category: 'system', sub: 'notifications', zh: '锁屏通知', en: 'Lock screen notifications', descZh: '在锁屏上显示通知。', descEn: 'Show notifications on the lock screen.', keys: ['锁屏通知', 'lock'], riskZh: '可能暴露通知内容', riskEn: 'May reveal notification content', status: 'NATIVE', nativeZh: '设置 > 系统 > 通知', nativeEn: 'Settings > System > Notifications', defaultValue: true }),

  action({ id: 'focusSession', category: 'system', sub: 'focus', zh: '专注时段', en: 'Focus session', descZh: '专注助手由系统页面管理，这里只打开对应入口。', descEn: 'Focus assist is managed by the system page. This opens that entry.', keys: ['专注', 'zhuanzhu', 'focus'], riskZh: '跳转到系统页面', riskEn: 'Opens the system page', status: 'URI', nativeZh: '设置 > 系统 > 专注', nativeEn: 'Settings > System > Focus', actionZh: '打开专注页', actionEn: 'Open Focus' }),
  toggle({ id: 'focusQuiet', category: 'system', sub: 'focus', zh: '专注时开启勿扰', en: 'Do not disturb during focus', descZh: '开始专注时段时同步打开勿扰。', descEn: 'Turn on Do not disturb when a focus session starts.', keys: ['专注勿扰', 'focus quiet'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 专注', nativeEn: 'Settings > System > Focus', defaultValue: true }),

  select({ id: 'powerMode', category: 'system', sub: 'power', zh: '电源模式', en: 'Power mode', descZh: '在性能和续航之间选择。', descEn: 'Choose between performance and battery life.', keys: ['电源', 'dianyuan', 'power'], riskZh: '受控管理项', riskEn: 'Managed setting', status: 'MANAGED', nativeZh: '设置 > 系统 > 电源和电池', nativeEn: 'Settings > System > Power & battery', defaultValue: 'balanced', options: [{ id: 'saver', zh: '最佳能效', en: 'Best power efficiency' }, { id: 'balanced', zh: '平衡', en: 'Balanced' }, { id: 'performance', zh: '最佳性能', en: 'Best performance' }] }),
  select({ id: 'sleep', category: 'system', sub: 'power', zh: '睡眠时间', en: 'Sleep after', descZh: '接通电源后多久进入睡眠。', descEn: 'How long before the PC sleeps on power.', keys: ['睡眠', 'shuimian', 'sleep'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 电源和电池 > 屏幕和睡眠', nativeEn: 'Settings > System > Power & battery > Screen and sleep', defaultValue: '15', options: [{ id: '5', zh: '5 分钟', en: '5 minutes' }, { id: '15', zh: '15 分钟', en: '15 minutes' }, { id: 'never', zh: '从不', en: 'Never' }] }),
  toggle({ id: 'batterySaver', category: 'system', sub: 'power', zh: '节能模式', en: 'Battery saver', descZh: '电量较低时限制后台活动。', descEn: 'Limit background activity when battery is low.', keys: ['节能', 'jieneng', 'battery'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 电源和电池', nativeEn: 'Settings > System > Power & battery' }),

  toggle({ id: 'storageSense', category: 'system', sub: 'storage', zh: '存储感知', en: 'Storage Sense', descZh: '自动清理临时文件。', descEn: 'Clean temporary files automatically.', keys: ['存储', 'cunchu', 'storage'], riskZh: '会删除临时文件', riskEn: 'Removes temporary files', status: 'NATIVE', nativeZh: '设置 > 系统 > 存储', nativeEn: 'Settings > System > Storage', defaultValue: true }),
  action({ id: 'cleanTemp', category: 'system', sub: 'storage', zh: '清理临时文件', en: 'Clean temporary files', descZh: '演示清理动作，不会删除你电脑上的文件。', descEn: 'Demo cleanup only. It does not delete files on your computer.', keys: ['临时文件', 'temp'], riskZh: '演示操作', riskEn: 'Demo action', status: 'MANAGED', nativeZh: '设置 > 系统 > 存储 > 临时文件', nativeEn: 'Settings > System > Storage > Temporary files', actionZh: '立即清理', actionEn: 'Clean now' }),

  toggle({ id: 'snap', category: 'system', sub: 'multitask', zh: '贴靠窗口', en: 'Snap windows', descZh: '拖到屏幕边缘时贴靠窗口。', descEn: 'Snap windows when dragged to an edge.', keys: ['贴靠', 'tiekao', 'snap'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 多任务处理', nativeEn: 'Settings > System > Multitasking', defaultValue: true }),
  select({ id: 'altTab', category: 'system', sub: 'multitask', zh: 'Alt+Tab 显示内容', en: 'Alt+Tab contents', descZh: '选择 Alt+Tab 是否包含浏览器标签。', descEn: 'Choose whether Alt+Tab includes browser tabs.', keys: ['alt tab', 'alttab'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 系统 > 多任务处理', nativeEn: 'Settings > System > Multitasking', defaultValue: 'windows', options: [{ id: 'windows', zh: '仅窗口', en: 'Windows only' }, { id: 'tabs', zh: '窗口和标签页', en: 'Windows and tabs' }] }),

  toggle({ id: 'clipHistory', category: 'system', sub: 'clipboard', zh: '剪贴板历史记录', en: 'Clipboard history', descZh: '保存最近复制的项目。', descEn: 'Keep recently copied items.', keys: ['剪贴板', 'jiantieban', 'clipboard'], riskZh: '历史记录可能包含敏感文本', riskEn: 'History may contain sensitive text', status: 'NATIVE', nativeZh: '设置 > 系统 > 剪贴板', nativeEn: 'Settings > System > Clipboard' }),
  toggle({ id: 'clipSync', category: 'system', sub: 'clipboard', zh: '跨设备同步', en: 'Sync across devices', descZh: '在已登录设备间同步剪贴板。', descEn: 'Sync the clipboard across signed-in devices.', keys: ['剪贴板同步', 'clipboard sync'], riskZh: '需要账户同步', riskEn: 'Requires account sync', status: 'NATIVE', nativeZh: '设置 > 系统 > 剪贴板', nativeEn: 'Settings > System > Clipboard' }),

  readonlySetting({ id: 'activationState', category: 'system', sub: 'activation', zh: '激活状态', en: 'Activation state', descZh: '只读取激活状态，不在演示里更改。', descEn: 'Reads activation state only.', keys: ['激活', 'jihuo', 'activation'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 系统 > 激活', nativeEn: 'Settings > System > Activation', defaultValue: 'Windows 已激活' }),
  action({ id: 'productKey', category: 'system', sub: 'activation', zh: '更改产品密钥', en: 'Change product key', descZh: '演示入口，不会提交真实密钥。', descEn: 'Demo entry. No real key is submitted.', keys: ['产品密钥', 'product key'], riskZh: '需要管理员', riskEn: 'Needs administrator', status: 'MANAGED', nativeZh: '设置 > 系统 > 激活', nativeEn: 'Settings > System > Activation', actionZh: '打开更改入口', actionEn: 'Open change entry' }),

  action({ id: 'resetPc', category: 'system', sub: 'recovery', zh: '重置此电脑', en: 'Reset this PC', descZh: '演示只展示恢复说明，不会重置任何电脑。', descEn: 'Shows recovery guidance only. Nothing is reset.', keys: ['重置', 'chongzhi', 'reset'], riskZh: '高风险，演示中不会执行', riskEn: 'High risk, not executed in the demo', status: 'MANAGED', nativeZh: '设置 > 系统 > 恢复', nativeEn: 'Settings > System > Recovery', actionZh: '查看恢复说明', actionEn: 'View recovery notes' }),
  action({ id: 'advancedStartup', category: 'system', sub: 'recovery', zh: '高级启动', en: 'Advanced startup', descZh: '演示入口，不会重启电脑。', descEn: 'Demo entry. The computer is not restarted.', keys: ['高级启动', 'advanced startup'], riskZh: '真实环境会重启', riskEn: 'A real session would restart', status: 'URI', nativeZh: '设置 > 系统 > 恢复 > 高级启动', nativeEn: 'Settings > System > Recovery > Advanced startup', actionZh: '查看说明', actionEn: 'View notes' }),

  action({ id: 'troubleshootNet', category: 'system', sub: 'troubleshoot', zh: '网络疑难解答', en: 'Network troubleshooter', descZh: '运行一次演示诊断并写入审计日志。', descEn: 'Run a demo diagnosis and write an audit entry.', keys: ['疑难解答', 'troubleshoot'], riskZh: '演示诊断', riskEn: 'Demo diagnosis', status: 'MANAGED', nativeZh: '设置 > 系统 > 疑难解答', nativeEn: 'Settings > System > Troubleshoot', actionZh: '开始诊断', actionEn: 'Start diagnosis' }),
  action({ id: 'troubleshootAudio', category: 'system', sub: 'troubleshoot', zh: '音频疑难解答', en: 'Audio troubleshooter', descZh: '检查演示音频设备状态。', descEn: 'Check the demo audio device state.', keys: ['音频疑难', 'audio troubleshoot'], riskZh: '演示诊断', riskEn: 'Demo diagnosis', status: 'MANAGED', nativeZh: '设置 > 系统 > 疑难解答', nativeEn: 'Settings > System > Troubleshoot', actionZh: '开始诊断', actionEn: 'Start diagnosis' }),

  readonlySetting({ id: 'deviceName', category: 'system', sub: 'about', zh: '设备名称', en: 'Device name', descZh: '演示设备名称，只读。', descEn: 'Demo device name, read-only.', keys: ['设备名称', 'about', '关于'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 系统 > 关于', nativeEn: 'Settings > System > About', defaultValue: 'RUDDERSET-DEMO' }),
  readonlySetting({ id: 'windowsEdition', category: 'system', sub: 'about', zh: 'Windows 规格', en: 'Windows specifications', descZh: '演示系统版本信息。', descEn: 'Demo Windows edition details.', keys: ['windows 规格', 'edition'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 系统 > 关于', nativeEn: 'Settings > System > About', defaultValue: 'Windows 11 专业版 · 演示' }),

  toggle({ id: 'btRadio', category: 'devices', sub: 'bluetooth', zh: '蓝牙', en: 'Bluetooth', descZh: '打开或关闭蓝牙无线电。', descEn: 'Turn the Bluetooth radio on or off.', keys: ['蓝牙', 'lanya', 'bluetooth'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备', nativeEn: 'Settings > Bluetooth & devices', defaultValue: true }),
  action({ id: 'btPair', category: 'devices', sub: 'bluetooth', zh: '添加设备', en: 'Add device', descZh: '演示配对流程，不会连接真实设备。', descEn: 'Demo pairing. No real device is connected.', keys: ['配对', 'pair'], riskZh: '演示操作', riskEn: 'Demo action', status: 'MANAGED', nativeZh: '设置 > 蓝牙和设备 > 添加设备', nativeEn: 'Settings > Bluetooth & devices > Add device', actionZh: '开始搜索', actionEn: 'Start search' }),

  toggle({ id: 'printerDefault', category: 'devices', sub: 'printers', zh: '让 Windows 管理默认打印机', en: 'Let Windows manage the default printer', descZh: '由系统选择最近使用的打印机。', descEn: 'Let Windows choose the last used printer.', keys: ['打印机', 'dayinji', 'printer'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > 打印机和扫描仪', nativeEn: 'Settings > Bluetooth & devices > Printers & scanners', defaultValue: true }),
  action({ id: 'printerAdd', category: 'devices', sub: 'printers', zh: '添加打印机', en: 'Add a printer', descZh: '演示搜索，不会安装驱动。', descEn: 'Demo search. No driver is installed.', keys: ['添加打印机', 'add printer'], riskZh: '演示操作', riskEn: 'Demo action', status: 'MANAGED', nativeZh: '设置 > 蓝牙和设备 > 打印机和扫描仪', nativeEn: 'Settings > Bluetooth & devices > Printers & scanners', actionZh: '搜索打印机', actionEn: 'Search printers' }),

  select({ id: 'mousePrimary', category: 'devices', sub: 'mouse', zh: '主按钮', en: 'Primary button', descZh: '选择左键或右键作为主按钮。', descEn: 'Choose left or right as the primary button.', keys: ['鼠标', 'shubiao', 'mouse'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > 鼠标', nativeEn: 'Settings > Bluetooth & devices > Mouse', defaultValue: 'left', options: [{ id: 'left', zh: '左', en: 'Left' }, { id: 'right', zh: '右', en: 'Right' }] }),
  toggle({ id: 'mouseScroll', category: 'devices', sub: 'mouse', zh: '滚动非活动窗口', en: 'Scroll inactive windows', descZh: '悬停时滚动未聚焦的窗口。', descEn: 'Scroll inactive windows on hover.', keys: ['滚动', 'scroll'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > 鼠标', nativeEn: 'Settings > Bluetooth & devices > Mouse', defaultValue: true }),

  toggle({ id: 'keyRepeat', category: 'devices', sub: 'keyboard', zh: '按键重复', en: 'Key repeat', descZh: '按住按键时重复输入。', descEn: 'Repeat characters while a key is held.', keys: ['键盘', 'jianpan', 'keyboard'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > 键盘', nativeEn: 'Settings > Bluetooth & devices > Keyboard', defaultValue: true }),
  toggle({ id: 'inputIndicator', category: 'devices', sub: 'keyboard', zh: '输入指示器', en: 'Input indicator', descZh: '在任务栏显示当前输入法。', descEn: 'Show the current input method on the taskbar.', keys: ['输入指示', 'ime'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 时间和语言 > 输入', nativeEn: 'Settings > Time & language > Typing', defaultValue: true }),

  toggle({ id: 'touchTap', category: 'devices', sub: 'touchpad', zh: '轻触点击', en: 'Tap to click', descZh: '轻触触摸板即可单击。', descEn: 'Tap the touchpad to click.', keys: ['触摸板', 'chumoban', 'touchpad'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > 触摸板', nativeEn: 'Settings > Bluetooth & devices > Touchpad', defaultValue: true }),
  toggle({ id: 'touchScroll', category: 'devices', sub: 'touchpad', zh: '双指滚动', en: 'Two-finger scroll', descZh: '用两指滚动页面。', descEn: 'Scroll with two fingers.', keys: ['双指滚动', 'two finger'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > 触摸板', nativeEn: 'Settings > Bluetooth & devices > Touchpad', defaultValue: true }),

  toggle({ id: 'usbNotify', category: 'devices', sub: 'usb', zh: 'USB 连接通知', en: 'USB connection notification', descZh: '设备连接异常时通知。', descEn: 'Notify when a USB device has a connection problem.', keys: ['usb', 'usb设置'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > USB', nativeEn: 'Settings > Bluetooth & devices > USB', defaultValue: true }),
  toggle({ id: 'usbPower', category: 'devices', sub: 'usb', zh: 'USB 节电', en: 'USB power saving', descZh: '允许系统关闭空闲 USB 设备电源。', descEn: 'Allow the system to power down idle USB devices.', keys: ['usb节电', 'usb power'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 蓝牙和设备 > USB', nativeEn: 'Settings > Bluetooth & devices > USB', defaultValue: true }),

  toggle({ id: 'wifi', category: 'network', sub: 'wlan', zh: 'WLAN 无线网络连接', en: 'WLAN', descZh: '打开或关闭无线网络。', descEn: 'Turn Wi-Fi on or off.', keys: ['wifi', 'wlan', '无线', '网络', 'wangluo'], riskZh: '关闭后演示网络会断开', riskEn: 'Turning it off disconnects the demo network', status: 'NATIVE', nativeZh: '设置 > 网络和 Internet > WLAN', nativeEn: 'Settings > Network & internet > WLAN', defaultValue: true }),
  readonlySetting({ id: 'ethernetState', category: 'network', sub: 'ethernet', zh: '以太网状态', en: 'Ethernet status', descZh: '演示环境未插入网线。', descEn: 'No cable is connected in the demo.', keys: ['以太网', 'yitaiwang', 'ethernet'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 网络和 Internet > 以太网', nativeEn: 'Settings > Network & internet > Ethernet', defaultValue: '未连接' }),
  toggle({ id: 'metered', category: 'network', sub: 'ethernet', zh: '按流量计费的连接', en: 'Metered connection', descZh: '将以太网标记为按流量计费。', descEn: 'Mark Ethernet as a metered connection.', keys: ['按流量计费', 'metered'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 网络和 Internet > 以太网', nativeEn: 'Settings > Network & internet > Ethernet' }),

  toggle({ id: 'proxyAuto', category: 'network', sub: 'proxy', zh: '自动检测设置', en: 'Automatically detect settings', descZh: '自动检测代理配置。', descEn: 'Detect proxy settings automatically.', keys: ['代理', 'daili', 'proxy'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 网络和 Internet > 代理', nativeEn: 'Settings > Network & internet > Proxy', defaultValue: true }),
  toggle({ id: 'proxyManual', category: 'network', sub: 'proxy', zh: '使用代理服务器', en: 'Use a proxy server', descZh: '手动指定代理。', descEn: 'Set a proxy manually.', keys: ['代理服务器', 'proxy server'], riskZh: '错误代理会导致无法联网', riskEn: 'A wrong proxy can block the network', status: 'NATIVE', nativeZh: '设置 > 网络和 Internet > 代理', nativeEn: 'Settings > Network & internet > Proxy' }),

  toggle({ id: 'vpnOn', category: 'network', sub: 'vpn', zh: 'VPN 连接', en: 'VPN connection', descZh: '连接或断开演示 VPN。', descEn: 'Connect or disconnect the demo VPN.', keys: ['vpn', '虚拟专用网'], riskZh: '演示连接', riskEn: 'Demo connection', status: 'MANAGED', nativeZh: '设置 > 网络和 Internet > VPN', nativeEn: 'Settings > Network & internet > VPN' }),
  readonlySetting({ id: 'vpnProfile', category: 'network', sub: 'vpn', zh: 'VPN 配置', en: 'VPN profile', descZh: '当前演示配置名称。', descEn: 'Current demo profile name.', keys: ['vpn配置', 'vpn profile'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 网络和 Internet > VPN', nativeEn: 'Settings > Network & internet > VPN', defaultValue: '演示 VPN' }),

  select({ id: 'dns', category: 'network', sub: 'advanced', zh: 'DNS 服务器', en: 'DNS servers', descZh: '通过受控流程选择 DNS。', descEn: 'Choose DNS through a managed flow.', keys: ['dns', '改dns', 'gaidns'], riskZh: '受控管理项', riskEn: 'Managed setting', status: 'MANAGED', nativeZh: '设置 > 网络和 Internet > 高级网络设置', nativeEn: 'Settings > Network & internet > Advanced network settings', defaultValue: 'auto', options: [{ id: 'auto', zh: '自动 (DHCP)', en: 'Automatic (DHCP)' }, { id: 'ali', zh: '公共 DNS A', en: 'Public DNS A' }, { id: 'cf', zh: '公共 DNS B', en: 'Public DNS B' }] }),
  action({ id: 'netReset', category: 'network', sub: 'advanced', zh: '网络重置', en: 'Network reset', descZh: '演示重置，不会改动本机网络。', descEn: 'Demo reset. Your computer network is unchanged.', keys: ['网络重置', 'network reset'], riskZh: '真实环境会断开网络', riskEn: 'A real reset disconnects the network', status: 'MANAGED', nativeZh: '设置 > 网络和 Internet > 高级网络设置', nativeEn: 'Settings > Network & internet > Advanced network settings', actionZh: '模拟重置', actionEn: 'Simulate reset' }),

  select({ id: 'themeMode', category: 'personal', sub: 'themes', zh: '选择模式', en: 'Choose a mode', descZh: '浅色、深色或跟随 Windows。', descEn: 'Light, dark, or follow Windows.', keys: ['主题', 'zhuti', 'theme'], riskZh: '立即改变预览外观', riskEn: 'Changes the preview appearance immediately', status: 'NATIVE', nativeZh: '设置 > 个性化 > 主题', nativeEn: 'Settings > Personalization > Themes', defaultValue: 'light', options: [{ id: 'light', zh: '浅色', en: 'Light' }, { id: 'dark', zh: '深色', en: 'Dark' }, { id: 'system', zh: '跟随 Windows', en: 'Follow Windows' }] }),
  toggle({ id: 'dark', category: 'personal', sub: 'colors', zh: '深色模式', en: 'Dark mode', descZh: '切换预览窗口的深色或浅色外观。', descEn: 'Switch the preview between dark and light.', keys: ['深色', '深色模式', 'shense', 'dark'], riskZh: '立即生效', riskEn: 'Applies immediately', status: 'NATIVE', nativeZh: '设置 > 个性化 > 颜色', nativeEn: 'Settings > Personalization > Colors' }),
  select({ id: 'accent', category: 'personal', sub: 'colors', zh: '强调色', en: 'Accent color', descZh: '选择预览和网站共用的强调色。', descEn: 'Choose the accent shared by the preview and the site.', keys: ['强调色', 'qiangdiao', 'accent', 'color'], riskZh: '立即生效', riskEn: 'Applies immediately', status: 'NATIVE', nativeZh: '设置 > 个性化 > 颜色 > 强调色', nativeEn: 'Settings > Personalization > Colors > Accent', defaultValue: 'blue', options: [{ id: 'blue', zh: 'Windows 蓝', en: 'Windows blue' }, { id: 'emerald', zh: '翡翠绿', en: 'Jade green' }, { id: 'violet', zh: '极光紫', en: 'Aurora violet' }, { id: 'coral', zh: '珊瑚红', en: 'Coral red' }, { id: 'amber', zh: '琥珀金', en: 'Amber gold' }] }),
  toggle({ id: 'transparency', category: 'personal', sub: 'colors', zh: '透明效果', en: 'Transparency effects', descZh: '打开窗口与系统界面的透明效果。', descEn: 'Turn on transparency for windows and the shell.', keys: ['透明', 'touming', 'mica'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 颜色', nativeEn: 'Settings > Personalization > Colors', defaultValue: true }),

  select({ id: 'wallpaper', category: 'personal', sub: 'background', zh: '背景契合', en: 'Background fit', descZh: '选择桌面背景的填充方式。', descEn: 'Choose how the desktop background fits.', keys: ['背景', 'beijing', 'background'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 背景', nativeEn: 'Settings > Personalization > Background', defaultValue: 'fill', options: [{ id: 'fill', zh: '填充', en: 'Fill' }, { id: 'fit', zh: '适应', en: 'Fit' }, { id: 'stretch', zh: '拉伸', en: 'Stretch' }] }),
  toggle({ id: 'bgSlideshow', category: 'personal', sub: 'background', zh: '幻灯片放映', en: 'Slideshow', descZh: '定时切换桌面背景。', descEn: 'Change the desktop background on a timer.', keys: ['幻灯片', 'slideshow'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 背景', nativeEn: 'Settings > Personalization > Background' }),

  toggle({ id: 'lockTips', category: 'personal', sub: 'lock', zh: '锁屏趣味提示', en: 'Lock screen tips', descZh: '在锁屏上显示提示和技巧。', descEn: 'Show tips on the lock screen.', keys: ['锁屏', 'suoping', 'lock screen'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 锁屏界面', nativeEn: 'Settings > Personalization > Lock screen', defaultValue: true }),
  select({ id: 'lockBg', category: 'personal', sub: 'lock', zh: '锁屏背景', en: 'Lock screen background', descZh: '选择 Windows 聚焦或图片。', descEn: 'Choose Windows spotlight or a picture.', keys: ['锁屏背景', 'spotlight'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 锁屏界面', nativeEn: 'Settings > Personalization > Lock screen', defaultValue: 'spotlight', options: [{ id: 'spotlight', zh: 'Windows 聚焦', en: 'Windows spotlight' }, { id: 'picture', zh: '图片', en: 'Picture' }] }),

  select({ id: 'taskbar', category: 'personal', sub: 'taskbar', zh: '任务栏对齐', en: 'Taskbar alignment', descZh: '将任务栏图标靠左或居中。', descEn: 'Align taskbar icons left or center.', keys: ['任务栏', 'renwulan', 'rwldq', 'taskbar'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 任务栏', nativeEn: 'Settings > Personalization > Taskbar', defaultValue: 'center', options: [{ id: 'center', zh: '居中', en: 'Center' }, { id: 'left', zh: '靠左', en: 'Left' }] }),
  toggle({ id: 'taskbarHide', category: 'personal', sub: 'taskbar', zh: '自动隐藏任务栏', en: 'Auto-hide taskbar', descZh: '不使用时隐藏任务栏。', descEn: 'Hide the taskbar when it is not in use.', keys: ['自动隐藏', 'autohide'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 任务栏', nativeEn: 'Settings > Personalization > Taskbar' }),
  toggle({ id: 'widgets', category: 'personal', sub: 'taskbar', zh: '小组件', en: 'Widgets', descZh: '在任务栏显示小组件按钮。', descEn: 'Show the Widgets button on the taskbar.', keys: ['小组件', 'widgets'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 任务栏', nativeEn: 'Settings > Personalization > Taskbar', defaultValue: true }),

  toggle({ id: 'startRecent', category: 'personal', sub: 'start', zh: '显示最近添加的应用', en: 'Show recently added apps', descZh: '在开始菜单显示最近安装的应用。', descEn: 'Show recently installed apps on Start.', keys: ['开始菜单', 'kaishi', 'start'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 开始', nativeEn: 'Settings > Personalization > Start', defaultValue: true }),
  toggle({ id: 'startRecommend', category: 'personal', sub: 'start', zh: '显示推荐内容', en: 'Show recommendations', descZh: '在开始菜单显示建议。', descEn: 'Show suggestions on Start.', keys: ['推荐', 'recommendations'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 个性化 > 开始', nativeEn: 'Settings > Personalization > Start' }),

  readonlySetting({ id: 'fontCount', category: 'personal', sub: 'fonts', zh: '已安装字体', en: 'Installed fonts', descZh: '演示字体数量，只读。', descEn: 'Demo font count, read-only.', keys: ['字体', 'ziti', 'fonts'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 个性化 > 字体', nativeEn: 'Settings > Personalization > Fonts', defaultValue: '128 个字体' }),
  action({ id: 'fontPreview', category: 'personal', sub: 'fonts', zh: '预览字体', en: 'Preview a font', descZh: '在演示里切换预览字体。', descEn: 'Switch the preview font in the demo.', keys: ['预览字体', 'font preview'], riskZh: '仅影响演示', riskEn: 'Affects the demo only', status: 'APP_PREFERENCE', nativeZh: '设置 > 个性化 > 字体', nativeEn: 'Settings > Personalization > Fonts', actionZh: '切换预览', actionEn: 'Switch preview' }),

  action({ id: 'startupApps', category: 'apps', sub: 'startup', zh: '启动项', en: 'Startup apps', descZh: '管理登录后自动启动的应用。', descEn: 'Manage apps that start after sign-in.', keys: ['启动', '启动项', 'qidong', 'startup'], riskZh: '可在 8 秒内撤销', riskEn: 'Can be undone within 8 seconds', status: 'MANAGED', nativeZh: '设置 > 应用 > 启动', nativeEn: 'Settings > Apps > Startup', actionZh: '查看启动项', actionEn: 'View startup apps' }),
  select({ id: 'defaultBrowser', category: 'apps', sub: 'defaults', zh: '默认浏览器', en: 'Default browser', descZh: '选择演示默认浏览器。', descEn: 'Choose the demo default browser.', keys: ['默认应用', 'moren', 'browser'], riskZh: '演示选择', riskEn: 'Demo choice', status: 'MANAGED', nativeZh: '设置 > 应用 > 默认应用', nativeEn: 'Settings > Apps > Default apps', defaultValue: 'edge', options: [{ id: 'edge', zh: '系统浏览器', en: 'System browser' }, { id: 'other', zh: '其他浏览器', en: 'Another browser' }] }),
  action({ id: 'installedList', category: 'apps', sub: 'installed', zh: '已安装应用', en: 'Installed apps', descZh: '刷新演示应用列表。', descEn: 'Refresh the demo app list.', keys: ['已安装', 'installed'], riskZh: '演示操作', riskEn: 'Demo action', status: 'READ_ONLY', nativeZh: '设置 > 应用 > 已安装的应用', nativeEn: 'Settings > Apps > Installed apps', actionZh: '刷新列表', actionEn: 'Refresh list' }),
  toggle({ id: 'optionalNetfx', category: 'apps', sub: 'optional', zh: '可选功能示例', en: 'Sample optional feature', descZh: '打开或关闭一个演示可选组件。', descEn: 'Turn a demo optional component on or off.', keys: ['可选功能', 'optional'], riskZh: '真实环境可能需要管理员', riskEn: 'A real change may need administrator', status: 'MANAGED', nativeZh: '设置 > 应用 > 可选功能', nativeEn: 'Settings > Apps > Optional features' }),

  readonlySetting({ id: 'accountName', category: 'accounts', sub: 'info', zh: '账户名称', en: 'Account name', descZh: '演示本地账户，只读。', descEn: 'Demo local account, read-only.', keys: ['账户', 'zhanghu', 'account'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > 账户 > 你的信息', nativeEn: 'Settings > Accounts > Your info', defaultValue: '演示用户' }),
  toggle({ id: 'requireSignin', category: 'accounts', sub: 'signin', zh: '离开后需要重新登录', en: 'Require sign-in after absence', descZh: '从睡眠唤醒后要求登录。', descEn: 'Require sign-in after waking from sleep.', keys: ['登录', 'denglu', 'signin'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 账户 > 登录选项', nativeEn: 'Settings > Accounts > Sign-in options', defaultValue: true }),
  toggle({ id: 'dynamicLock', category: 'accounts', sub: 'signin', zh: '动态锁', en: 'Dynamic lock', descZh: '手机离开时锁定电脑。', descEn: 'Lock the PC when the phone leaves.', keys: ['动态锁', 'dynamic lock'], riskZh: '需要已配对手机', riskEn: 'Needs a paired phone', status: 'NATIVE', nativeZh: '设置 > 账户 > 登录选项', nativeEn: 'Settings > Accounts > Sign-in options' }),
  action({ id: 'addUser', category: 'accounts', sub: 'family', zh: '添加其他用户', en: 'Add another user', descZh: '演示入口，不会创建真实账户。', descEn: 'Demo entry. No real account is created.', keys: ['其他用户', 'family'], riskZh: '需要管理员', riskEn: 'Needs administrator', status: 'MANAGED', nativeZh: '设置 > 账户 > 家庭和其他用户', nativeEn: 'Settings > Accounts > Family & other users', actionZh: '查看说明', actionEn: 'View notes' }),

  toggle({ id: 'autoTime', category: 'time', sub: 'datetime', zh: '自动设置时间', en: 'Set time automatically', descZh: '使用网络时间同步时钟。', descEn: 'Sync the clock from network time.', keys: ['时间', 'shijian', 'time'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 时间和语言 > 日期和时间', nativeEn: 'Settings > Time & language > Date & time', defaultValue: true }),
  toggle({ id: 'autoZone', category: 'time', sub: 'datetime', zh: '自动设置时区', en: 'Set time zone automatically', descZh: '根据位置更新时区。', descEn: 'Update the time zone from location.', keys: ['时区', 'timezone'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 时间和语言 > 日期和时间', nativeEn: 'Settings > Time & language > Date & time', defaultValue: true }),
  select({ id: 'displayLang', category: 'time', sub: 'region', zh: 'Windows 显示语言', en: 'Windows display language', descZh: '演示语言选择，不会更改本机系统语言。', descEn: 'Demo language choice. Your system language is unchanged.', keys: ['语言', 'yuyan', 'language'], riskZh: '真实环境可能需要注销', riskEn: 'A real change may need sign-out', status: 'NATIVE', nativeZh: '设置 > 时间和语言 > 语言和区域', nativeEn: 'Settings > Time & language > Language & region', defaultValue: 'zh', options: [{ id: 'zh', zh: '中文（简体）', en: 'Chinese (Simplified)' }, { id: 'en', zh: 'English', en: 'English' }] }),
  toggle({ id: 'spellcheck', category: 'time', sub: 'typing', zh: '拼写检查', en: 'Spell check', descZh: '输入时标出拼写问题。', descEn: 'Highlight spelling issues while typing.', keys: ['拼写', 'pinxie', 'spell'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 时间和语言 > 输入', nativeEn: 'Settings > Time & language > Typing', defaultValue: true }),
  toggle({ id: 'textSuggest', category: 'time', sub: 'typing', zh: '文本建议', en: 'Text suggestions', descZh: '键入时显示建议。', descEn: 'Show suggestions while typing.', keys: ['文本建议', 'suggestions'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 时间和语言 > 输入', nativeEn: 'Settings > Time & language > Typing', defaultValue: true }),

  toggle({ id: 'gameMode', category: 'gaming', sub: 'gamemode', zh: '游戏模式', en: 'Game Mode', descZh: '开启或关闭 Windows 游戏模式。', descEn: 'Turn Windows Game Mode on or off.', keys: ['游戏模式', 'youxi', 'game mode'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 游戏 > 游戏模式', nativeEn: 'Settings > Gaming > Game Mode', defaultValue: true }),
  toggle({ id: 'gameBar', category: 'gaming', sub: 'gamebar', zh: 'Xbox Game Bar', en: 'Xbox Game Bar', descZh: '允许使用游戏栏快捷键。', descEn: 'Allow the Game Bar shortcut.', keys: ['game bar', '游戏栏'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 游戏 > Game Bar', nativeEn: 'Settings > Gaming > Game Bar', defaultValue: true }),
  toggle({ id: 'gameCapture', category: 'gaming', sub: 'captures', zh: '后台录制', en: 'Background recording', descZh: '在后台录制最近的游戏过程。', descEn: 'Record recent gameplay in the background.', keys: ['截图', 'jietu', 'capture'], riskZh: '会占用磁盘空间', riskEn: 'Uses disk space', status: 'NATIVE', nativeZh: '设置 > 游戏 > 截图', nativeEn: 'Settings > Gaming > Captures' }),
  toggle({ id: 'printScreen', category: 'gaming', sub: 'captures', zh: 'Print Screen 打开截图工具', en: 'Print Screen opens Snipping Tool', descZh: '按下 Print Screen 时打开截图工具。', descEn: 'Open Snipping Tool when Print Screen is pressed.', keys: ['print screen', '截图工具'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 键盘', nativeEn: 'Settings > Accessibility > Keyboard', defaultValue: true }),

  toggle({ id: 'magnifier', category: 'access', sub: 'vision', zh: '放大镜', en: 'Magnifier', descZh: '打开放大镜。', descEn: 'Turn on Magnifier.', keys: ['放大镜', 'fangdajing', 'magnifier'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 放大镜', nativeEn: 'Settings > Accessibility > Magnifier' }),
  toggle({ id: 'contrast', category: 'access', sub: 'vision', zh: '对比度主题', en: 'Contrast themes', descZh: '使用高对比度主题。', descEn: 'Use a contrast theme.', keys: ['对比度', 'contrast'], riskZh: '会改变系统配色', riskEn: 'Changes system colors', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 对比度主题', nativeEn: 'Settings > Accessibility > Contrast themes' }),
  select({ id: 'textScale', category: 'access', sub: 'textsize', zh: '文本大小', en: 'Text size', descZh: '调整系统文本缩放。', descEn: 'Adjust system text scaling.', keys: ['文本大小', 'text size'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 文本大小', nativeEn: 'Settings > Accessibility > Text size', defaultValue: '100', options: [{ id: '100', zh: '100%', en: '100%' }, { id: '125', zh: '125%', en: '125%' }, { id: '150', zh: '150%', en: '150%' }] }),
  select({ id: 'pointerSize', category: 'access', sub: 'pointer', zh: '鼠标指针大小', en: 'Pointer size', descZh: '调整指针大小。', descEn: 'Adjust pointer size.', keys: ['指针', 'zhizhen', 'pointer'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 鼠标指针和触控', nativeEn: 'Settings > Accessibility > Mouse pointer and touch', defaultValue: '1', options: [{ id: '1', zh: '标准', en: 'Default' }, { id: '2', zh: '较大', en: 'Larger' }, { id: '3', zh: '很大', en: 'Largest' }] }),
  toggle({ id: 'visualAlerts', category: 'access', sub: 'hearing', zh: '视觉通知', en: 'Visual alerts', descZh: '用闪烁代替声音提醒。', descEn: 'Flash the screen instead of playing a sound.', keys: ['听觉', 'hearing'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 音频', nativeEn: 'Settings > Accessibility > Audio' }),
  toggle({ id: 'stickyKeys', category: 'access', sub: 'accesskeys', zh: '粘滞键', en: 'Sticky keys', descZh: '依次按下修饰键，而不必同时按住。', descEn: 'Press modifier keys one at a time.', keys: ['粘滞键', 'sticky'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 键盘', nativeEn: 'Settings > Accessibility > Keyboard' }),
  toggle({ id: 'osk', category: 'access', sub: 'accesskeys', zh: '屏幕键盘', en: 'On-screen keyboard', descZh: '显示屏幕键盘。', descEn: 'Show the on-screen keyboard.', keys: ['屏幕键盘', 'osk'], riskZh: '低风险', riskEn: 'Low risk', status: 'NATIVE', nativeZh: '设置 > 辅助功能 > 键盘', nativeEn: 'Settings > Accessibility > Keyboard' }),

  readonlySetting({ id: 'defender', category: 'privacy', sub: 'security', zh: '病毒和威胁防护', en: 'Virus & threat protection', descZh: '只读取实时保护状态。', descEn: 'Reads real-time protection status only.', keys: ['defender', '安全中心', 'security'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: 'Windows 安全中心', nativeEn: 'Windows Security', defaultValue: '实时保护已开启' }),
  readonlySetting({ id: 'firewall', category: 'privacy', sub: 'security', zh: '防火墙', en: 'Firewall', descZh: '只读取防火墙状态。', descEn: 'Reads firewall status only.', keys: ['防火墙', 'firewall'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: 'Windows 安全中心 > 防火墙', nativeEn: 'Windows Security > Firewall', defaultValue: '防火墙已开启' }),
  toggle({ id: 'adId', category: 'privacy', sub: 'general', zh: '广告 ID', en: 'Advertising ID', descZh: '允许应用使用广告 ID。', descEn: 'Let apps use the advertising ID.', keys: ['广告', 'guanggao', 'advertising'], riskZh: '隐私相关', riskEn: 'Privacy related', status: 'NATIVE', nativeZh: '设置 > 隐私和安全性 > 常规', nativeEn: 'Settings > Privacy & security > General', defaultValue: true }),
  toggle({ id: 'location', category: 'privacy', sub: 'permissions', zh: '位置服务', en: 'Location', descZh: '允许应用访问位置。', descEn: 'Allow apps to access location.', keys: ['位置', 'weizhi', 'location'], riskZh: '隐私相关', riskEn: 'Privacy related', status: 'NATIVE', nativeZh: '设置 > 隐私和安全性 > 位置', nativeEn: 'Settings > Privacy & security > Location', defaultValue: true }),
  toggle({ id: 'camera', category: 'privacy', sub: 'permissions', zh: '相机访问', en: 'Camera access', descZh: '允许应用使用相机。', descEn: 'Allow apps to use the camera.', keys: ['相机', 'xiangji', 'camera'], riskZh: '隐私相关', riskEn: 'Privacy related', status: 'NATIVE', nativeZh: '设置 > 隐私和安全性 > 相机', nativeEn: 'Settings > Privacy & security > Camera', defaultValue: true }),
  toggle({ id: 'mic', category: 'privacy', sub: 'permissions', zh: '麦克风访问', en: 'Microphone access', descZh: '允许应用使用麦克风。', descEn: 'Allow apps to use the microphone.', keys: ['麦克风', 'maikefeng', 'microphone'], riskZh: '隐私相关', riskEn: 'Privacy related', status: 'NATIVE', nativeZh: '设置 > 隐私和安全性 > 麦克风', nativeEn: 'Settings > Privacy & security > Microphone', defaultValue: true }),
  select({ id: 'diagLevel', category: 'privacy', sub: 'diagnostics', zh: '诊断数据', en: 'Diagnostic data', descZh: '选择发送的诊断数据范围。', descEn: 'Choose how much diagnostic data is sent.', keys: ['诊断', 'zhenduan', 'diagnostics'], riskZh: '隐私相关', riskEn: 'Privacy related', status: 'NATIVE', nativeZh: '设置 > 隐私和安全性 > 诊断和反馈', nativeEn: 'Settings > Privacy & security > Diagnostics & feedback', defaultValue: 'required', options: [{ id: 'required', zh: '仅必需', en: 'Required only' }, { id: 'optional', zh: '可选诊断数据', en: 'Optional diagnostic data' }] }),

  toggle({ id: 'pauseUpdates', category: 'update', sub: 'pause', zh: '暂停更新', en: 'Pause updates', descZh: '按所选时长暂停演示更新。', descEn: 'Pause demo updates for the selected period.', keys: ['更新', 'gengxin', 'update', 'pause', '暂停'], riskZh: '受控管理项', riskEn: 'Managed setting', status: 'MANAGED', nativeZh: '设置 > Windows 更新 > 暂停更新', nativeEn: 'Settings > Windows Update > Pause updates' }),
  select({ id: 'pauseLength', category: 'update', sub: 'pause', zh: '暂停时长', en: 'Pause length', descZh: '选择暂停更新的时长。', descEn: 'Choose how long to pause updates.', keys: ['暂停时长', 'pause length'], riskZh: '受控管理项', riskEn: 'Managed setting', status: 'MANAGED', nativeZh: '设置 > Windows 更新', nativeEn: 'Settings > Windows Update', defaultValue: '7', options: [{ id: '7', zh: '暂停 1 周', en: 'Pause for 1 week' }, { id: '14', zh: '暂停 2 周', en: 'Pause for 2 weeks' }, { id: '35', zh: '暂停 5 周', en: 'Pause for 5 weeks' }] }),
  readonlySetting({ id: 'lastUpdate', category: 'update', sub: 'history', zh: '最近更新', en: 'Latest update', descZh: '演示更新历史中的最近一项。', descEn: 'Most recent item in the demo update history.', keys: ['更新历史', 'update history'], riskZh: '只读', riskEn: 'Read-only', status: 'READ_ONLY', nativeZh: '设置 > Windows 更新 > 更新历史记录', nativeEn: 'Settings > Windows Update > Update history', defaultValue: '演示累积更新已安装' }),

  toggle({ id: 'winI', category: 'replace', sub: 'replace', zh: '接管 Win + I', en: 'Take over Win + I', descZh: '仅在演示运行期间生效，不会替换 SystemSettings.exe。', descEn: 'Active only while the demo runs. SystemSettings.exe is not replaced.', keys: ['win+i', 'wini', '接管', 'jieguan', 'replace'], riskZh: '可逆，关闭即恢复', riskEn: 'Reversible, restored when turned off', status: 'MANAGED', nativeZh: '原生入口仍是 Windows 设置', nativeEn: 'The native entry remains Windows Settings' }),
  toggle({ id: 'tray', category: 'replace', sub: 'replace', zh: '开机托盘常驻', en: 'Keep tray icon at startup', descZh: '登录后在托盘保留 Rudderset。', descEn: 'Keep Rudderset in the tray after sign-in.', keys: ['托盘', 'tuopan', 'tray'], riskZh: '可随时关闭', riskEn: 'Can be turned off anytime', status: 'MANAGED', nativeZh: '无对应的系统设置页', nativeEn: 'No matching system Settings page' }),
  toggle({ id: 'startShortcut', category: 'replace', sub: 'replace', zh: '开始菜单快捷方式', en: 'Start menu shortcut', descZh: '在开始菜单放置 Rudderset 入口。', descEn: 'Place a Rudderset entry on Start.', keys: ['快捷方式', 'shortcut'], riskZh: '可随时移除', riskEn: 'Can be removed anytime', status: 'MANAGED', nativeZh: '开始菜单', nativeEn: 'Start menu', defaultValue: true }),
]

export const STARTUP_APPS = [
  { id: 'startupMail', name: '邮件', nameEn: 'Mail', publisher: '示例发布者', publisherEn: 'Sample publisher', impactZh: '低', impactEn: 'Low', path: 'C:\\Program Files\\Sample\\Mail\\mail.exe', defaultOn: true },
  { id: 'startupChat', name: '聊天', nameEn: 'Chat', publisher: '示例发布者', publisherEn: 'Sample publisher', impactZh: '中', impactEn: 'Medium', path: 'C:\\Program Files\\Sample\\Chat\\chat.exe', defaultOn: false },
  { id: 'startupCloud', name: '云盘', nameEn: 'Cloud drive', publisher: '示例发布者', publisherEn: 'Sample publisher', impactZh: '高', impactEn: 'High', path: 'C:\\Program Files\\Sample\\Cloud\\cloud.exe', defaultOn: true },
  { id: 'startupNotes', name: '笔记', nameEn: 'Notes', publisher: '示例发布者', publisherEn: 'Sample publisher', impactZh: '低', impactEn: 'Low', path: 'C:\\Program Files\\Sample\\Notes\\notes.exe', defaultOn: false },
] as const

export const WIFI_NETWORKS = [
  { ssid: 'Home Network', secure: true },
  { ssid: 'Office-WiFi', secure: true },
  { ssid: 'Cafe-Guest', secure: false },
]

export function settingMatches(setting: PreviewSetting, raw: string): boolean {
  const q = raw.trim().toLowerCase()
  if (!q) return true
  const hay = [setting.zh, setting.en, setting.descZh, setting.descEn, setting.category, setting.sub, ...setting.keys]
    .join(' ')
    .toLowerCase()
  return hay.includes(q) || setting.keys.some((key) => key.toLowerCase().includes(q) || q.includes(key.toLowerCase()))
}

export function findCategory(id: string) {
  return CATEGORIES.find((item) => item.id === id)
}

export function findSub(categoryId: string, subId: string) {
  return findCategory(categoryId)?.subs.find((item) => item.id === subId)
}
