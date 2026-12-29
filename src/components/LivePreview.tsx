import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ACCENTS, type Accent, type Lang, type Theme } from '../prefs'
import {
  CATEGORIES,
  SETTINGS,
  STARTUP_APPS,
  WIFI_NETWORKS,
  findCategory,
  findSub,
  settingMatches,
  type PreviewSetting,
} from '../preview/catalog'
import { Mark } from './Mark'

type View =
  | { page: 'home' }
  | { page: 'replace' }
  | { page: 'search' }
  | { page: 'category'; category: string }
  | { page: 'sub'; category: string; sub: string }
  | { page: 'advanced' }
  | { page: 'snapshots' }
  | { page: 'history' }
  | { page: 'audit' }
  | { page: 'appsettings' }

interface Snapshot {
  id: string
  at: string
  label: string
  values: Record<string, string | boolean>
  startup: Record<string, boolean>
  wifiSsid: string | null
}

interface HistoryItem {
  id: string
  at: string
  label: string
  undo: () => void
}

interface AuditItem {
  id: string
  at: string
  text: string
}

interface ToastState {
  text: string
  undo?: () => void
  sticky?: boolean
}

const ACCENT_HEX: Record<Accent, string> = {
  blue: '#0a6fd1',
  emerald: '#0f7f45',
  violet: '#6446d6',
  coral: '#c9353c',
  amber: '#b87400',
}

const ACCENT_NAMES: Record<Accent, { zh: string; en: string }> = {
  blue: { zh: 'Windows 蓝', en: 'Windows blue' },
  emerald: { zh: '翡翠绿', en: 'Jade green' },
  violet: { zh: '极光紫', en: 'Aurora violet' },
  coral: { zh: '珊瑚红', en: 'Coral red' },
  amber: { zh: '琥珀金', en: 'Amber gold' },
}

function nowLabel() {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false })
}

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function initialValues() {
  const values: Record<string, string | boolean> = {}
  for (const item of SETTINGS) values[item.id] = item.defaultValue
  return values
}

function initialStartup() {
  const startup: Record<string, boolean> = {}
  for (const app of STARTUP_APPS) startup[app.id] = app.defaultOn
  return startup
}

export function LivePreview({
  lang,
  theme,
  accent,
  onLang,
  onTheme,
  onAccent,
}: {
  lang: Lang
  theme: Theme
  accent: Accent
  onLang: (lang: Lang) => void
  onTheme: (theme: Theme) => void
  onAccent: (accent: Accent) => void
}) {
  const zh = lang === 'zh'
  const searchRef = useRef<HTMLInputElement>(null)
  const [view, setView] = useState<View>({ page: 'home' })
  const [query, setQuery] = useState('')
  const [values, setValues] = useState(initialValues)
  const [startup, setStartup] = useState(initialStartup)
  const [snapshots, setSnapshots] = useState<Snapshot[]>([])
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [audit, setAudit] = useState<AuditItem[]>([
    { id: 'boot', at: nowLabel(), text: zh ? '演示窗口已打开，未改动本机。' : 'Demo window opened. This computer was not changed.' },
  ])
  const [recent, setRecent] = useState<string[]>([])
  const [diagOpen, setDiagOpen] = useState(false)
  const [compare, setCompare] = useState(false)
  const [appearanceOpen, setAppearanceOpen] = useState(false)
  const [expert, setExpert] = useState(false)
  const [density, setDensity] = useState<'standard' | 'compact'>('standard')
  const [material, setMaterial] = useState<'glass' | 'frost'>('glass')
  const [scale, setScale] = useState<'90' | '100' | '110' | '120'>('100')
  const [navOpen, setNavOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const [closed, setClosed] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [wifiOn, setWifiOn] = useState(true)
  const [wifiSsid, setWifiSsid] = useState<string | null>('Home Network')
  const [nearby, setNearby] = useState(WIFI_NETWORKS)
  const [saved, setSaved] = useState(['Home Network', 'Office-WiFi'])
  const [scanNote, setScanNote] = useState('')
  const [newSsid, setNewSsid] = useState('')
  const [newPass, setNewPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [lastCheck, setLastCheck] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const [pendingUpdate, setPendingUpdate] = useState(false)
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  const dark = theme === 'dark'
  const accentHex = ACCENT_HEX[accent]
  const liveValues: Record<string, string | boolean> = { ...values, dark, themeMode: theme, accent }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        setView({ page: 'search' })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const results = useMemo(() => SETTINGS.filter((item) => settingMatches(item, query)), [query])

  function log(text: string) {
    setAudit((items) => [{ id: uid(), at: nowLabel(), text }, ...items].slice(0, 40))
  }

  function showToast(next: ToastState, ms = 4200) {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    setToast(next)
    if (!next.sticky) {
      toastTimer.current = window.setTimeout(() => setToast(null), ms)
    }
  }

  function capture(label: string): Snapshot {
    return {
      id: uid(),
      at: nowLabel(),
      label,
      values: { ...values },
      startup: { ...startup },
      wifiSsid,
    }
  }

  function remember(label: string, undo: () => void) {
    const snap = capture(label)
    setSnapshots((items) => [snap, ...items].slice(0, 20))
    setHistory((items) => [{ id: uid(), at: snap.at, label, undo }, ...items].slice(0, 40))
    log(label)
  }

  function setValue(id: string, value: string | boolean, label: string) {
    const previous = values[id]
    if (previous === value) return
    setValues((current) => ({ ...current, [id]: value }))
    if (id === 'dark') onTheme(value ? 'dark' : 'light')
    if (id === 'themeMode' && (value === 'light' || value === 'dark')) onTheme(value)
    if (id === 'accent' && typeof value === 'string') onAccent(value as Accent)
    if (id === 'wifi') {
      setWifiOn(Boolean(value))
      if (!value) setWifiSsid(null)
    }
    remember(label, () => {
      setValues((current) => ({ ...current, [id]: previous }))
      if (id === 'dark') onTheme(previous ? 'dark' : 'light')
      if (id === 'themeMode' && (previous === 'light' || previous === 'dark')) onTheme(previous)
      if (id === 'accent' && typeof previous === 'string') onAccent(previous as Accent)
      if (id === 'wifi') setWifiOn(Boolean(previous))
    })
    showToast({
      text: zh ? `已更新：${label}` : `Updated: ${label}`,
      undo: () => {
        setValues((current) => ({ ...current, [id]: previous }))
        if (id === 'dark') onTheme(previous ? 'dark' : 'light')
        if (id === 'accent' && typeof previous === 'string') onAccent(previous as Accent)
        setToast(null)
      },
    })
  }

  function restoreSnapshot(snap: Snapshot) {
    setValues(snap.values)
    setStartup(snap.startup)
    setWifiSsid(snap.wifiSsid)
    setWifiOn(Boolean(snap.values.wifi))
    if (snap.values.dark === true || snap.values.dark === false) onTheme(snap.values.dark ? 'dark' : 'light')
    if (typeof snap.values.accent === 'string') onAccent(snap.values.accent as Accent)
    log(zh ? `已恢复快照：${snap.label}` : `Restored snapshot: ${snap.label}`)
    showToast({ text: zh ? '已恢复该快照' : 'Snapshot restored' })
  }

  function go(next: View) {
    setView(next)
    setNavOpen(false)
    setAppearanceOpen(false)
  }

  function runSearch(next: string) {
    setQuery(next)
    setView({ page: 'search' })
    if (next.trim()) setRecent((items) => [next.trim(), ...items.filter((item) => item !== next.trim())].slice(0, 6))
  }

  const title = pageTitle(view, zh)
  const subtitle = pageSubtitle(view, zh)

  if (closed) {
    return (
      <div className="live-window is-closed" id="demo">
        <p>{zh ? '演示窗口已关闭。这不会影响你的电脑。' : 'The demo window is closed. Your computer is unchanged.'}</p>
        <button type="button" className="live-primary" onClick={() => setClosed(false)}>
          {zh ? '重新打开演示' : 'Reopen demo'}
        </button>
      </div>
    )
  }

  return (
    <div
      className={`live-window ${dark ? 'is-dark' : 'is-light'} ${density === 'compact' ? 'is-compact' : ''} ${material === 'frost' ? 'is-frost' : ''} ${minimized ? 'is-minimized' : ''} ${maximized ? 'is-maximized' : ''}`}
      style={{
        ['--live-accent' as string]: accentHex,
        fontSize: `${Number(scale) / 100}rem`,
      }}
      id="demo"
    >
      <div className="live-titlebar">
        <div className="live-brand">
          <Mark size={18} />
          <span>Rudderset</span>
        </div>
        <div className="live-winbtns">
          <button type="button" aria-label={zh ? '最小化' : 'Minimize'} onClick={() => setMinimized((v) => !v)}>
            —
          </button>
          <button type="button" aria-label={zh ? '最大化' : 'Maximize'} onClick={() => setMaximized((v) => !v)}>
            □
          </button>
          <button type="button" className="is-close" aria-label={zh ? '关闭' : 'Close'} onClick={() => setClosed(true)}>
            ×
          </button>
        </div>
      </div>

      {minimized ? null : (
        <div className="live-shell">
          <aside className={`live-side ${navOpen ? 'is-open' : ''}`}>
            <div className="live-side-brand">
              <Mark size={28} />
              <strong>Rudderset</strong>
            </div>
            <label className="live-search">
              <span className="sr-only">{zh ? '搜索设置' : 'Search settings'}</span>
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => runSearch(e.target.value)}
                onFocus={() => setView({ page: 'search' })}
                placeholder={zh ? '搜索设置…' : 'Search settings…'}
                autoComplete="off"
              />
              <kbd>Ctrl K</kbd>
            </label>
            <button type="button" className="live-nav-toggle" onClick={() => setNavOpen((v) => !v)}>
              {navOpen ? (zh ? '收起导航' : 'Hide navigation') : zh ? '全部页面' : 'All pages'}
            </button>
            <nav className="live-nav" aria-label={zh ? '预览页面' : 'Preview pages'}>
              <NavBtn active={view.page === 'home'} onClick={() => go({ page: 'home' })} label={zh ? '系统概览' : 'Home'} />
              <NavBtn active={view.page === 'replace'} onClick={() => go({ page: 'replace' })} label={zh ? '一键替代 Win11 设置' : 'Replace Win11 Settings'} />
              <NavBtn active={view.page === 'search'} onClick={() => go({ page: 'search' })} label={zh ? '全局智能搜索' : 'Smart search'} />
              <p className="live-nav-label">{zh ? 'WINDOWS 11 设置分类' : 'WINDOWS 11 SETTINGS'}</p>
              {CATEGORIES.map((item) => (
                <NavBtn
                  key={item.id}
                  active={(view.page === 'category' || view.page === 'sub') && 'category' in view && view.category === item.id}
                  onClick={() => go(item.id === 'update' ? { page: 'category', category: 'update' } : { page: 'category', category: item.id })}
                  label={zh ? item.zh : item.en}
                  badge={item.count}
                />
              ))}
              <p className="live-nav-label">{zh ? '系统管理与恢复' : 'MANAGEMENT & RECOVERY'}</p>
              <NavBtn active={view.page === 'advanced'} onClick={() => go({ page: 'advanced' })} label={zh ? '高级系统管理' : 'Advanced management'} />
              <NavBtn active={view.page === 'snapshots'} onClick={() => go({ page: 'snapshots' })} label={zh ? '配置快照与恢复' : 'Snapshots & restore'} />
              <NavBtn active={view.page === 'history'} onClick={() => go({ page: 'history' })} label={zh ? '操作历史' : 'History'} />
              <NavBtn active={view.page === 'audit'} onClick={() => go({ page: 'audit' })} label={zh ? '安全审计日志' : 'Audit log'} />
              <p className="live-nav-label">{zh ? '应用' : 'APP'}</p>
              <NavBtn active={view.page === 'appsettings'} onClick={() => go({ page: 'appsettings' })} label={zh ? '软件设置' : 'App settings'} />
            </nav>
            <button type="button" className="live-mode" onClick={() => setExpert((v) => !v)}>
              <span>
                <strong>{expert ? (zh ? '专家模式' : 'Expert mode') : zh ? '标准模式' : 'Standard mode'}</strong>
                <em>{expert ? (zh ? '显示诊断与管理员说明' : 'Shows diagnostics and admin notes') : zh ? '不自动提权 · 常规项直接生效' : 'No auto elevation · ordinary items apply directly'}</em>
              </span>
              <i className={expert ? 'is-on' : ''} />
            </button>
          </aside>

          <section className="live-main">
            <header className="live-head">
              <div>
                <h3>{title}</h3>
                <p>{subtitle}</p>
              </div>
              <div className="live-head-actions">
                <span className="live-demo-pill">{zh ? '网页演示 · 不改动本机' : 'Web demo · PC unchanged'}</span>
                <button type="button" className={compare ? 'is-on' : ''} onClick={() => setCompare((v) => !v)}>
                  {zh ? '并排对照' : 'Side by side'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = dark ? 'light' : 'dark'
                    onTheme(next)
                    setValues((current) => ({ ...current, dark: next === 'dark', themeMode: next }))
                    log(zh ? `预览主题切换为${next === 'dark' ? '深色' : '浅色'}` : `Preview theme set to ${next}`)
                  }}
                >
                  {dark ? (zh ? '浅色' : 'Light') : zh ? '深色' : 'Dark'}
                </button>
                <div className="live-appear">
                  <button type="button" onClick={() => setAppearanceOpen((v) => !v)} aria-expanded={appearanceOpen}>
                    {zh ? '外观' : 'Appearance'}
                  </button>
                  {appearanceOpen ? (
                    <div className="live-pop" role="dialog" aria-label={zh ? '外观' : 'Appearance'}>
                      <p>{zh ? '强调色' : 'Accent'}</p>
                      <div className="live-accent-row">
                        {ACCENTS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            className={accent === item.id ? 'is-on' : ''}
                            onClick={() => {
                              onAccent(item.id)
                              setValues((current) => ({ ...current, accent: item.id }))
                              log(zh ? `强调色改为${ACCENT_NAMES[item.id].zh}` : `Accent set to ${ACCENT_NAMES[item.id].en}`)
                            }}
                          >
                            <i style={{ background: item.swatch }} />
                            {zh ? ACCENT_NAMES[item.id].zh : ACCENT_NAMES[item.id].en}
                          </button>
                        ))}
                      </div>
                      <p>{zh ? '界面密度' : 'Density'}</p>
                      <div className="live-seg">
                        <button type="button" className={density === 'standard' ? 'is-on' : ''} onClick={() => setDensity('standard')}>
                          {zh ? '标准' : 'Standard'}
                        </button>
                        <button type="button" className={density === 'compact' ? 'is-on' : ''} onClick={() => setDensity('compact')}>
                          {zh ? '紧凑' : 'Compact'}
                        </button>
                      </div>
                      <p>{zh ? '材质风格' : 'Material'}</p>
                      <div className="live-seg">
                        <button type="button" className={material === 'glass' ? 'is-on' : ''} onClick={() => setMaterial('glass')}>
                          {zh ? '柔光玻璃' : 'Soft glass'}
                        </button>
                        <button type="button" className={material === 'frost' ? 'is-on' : ''} onClick={() => setMaterial('frost')}>
                          {zh ? '轻透磨砂' : 'Light frost'}
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </header>

            <div className={`live-content ${compare ? 'is-compare' : ''}`}>
              <div className="live-pane">
                {view.page === 'home' ? (
                  <HomePage
                    zh={zh}
                    values={liveValues}
                    history={history}
                    snapshots={snapshots}
                    onToggle={(id, label) => setValue(id, !liveValues[id], label)}
                    onOpen={go}
                  />
                ) : null}
                {view.page === 'replace' ? (
                  <ReplacePage zh={zh} values={liveValues} onChange={setValue} expert={expert} />
                ) : null}
                {view.page === 'search' ? (
                  <SearchPage
                    zh={zh}
                    query={query}
                    results={results}
                    recent={recent}
                    diagOpen={diagOpen}
                    onDiag={() => setDiagOpen((v) => !v)}
                    onPick={(text) => runSearch(text)}
                    onOpen={(item) => go(item.category === 'replace' ? { page: 'replace' } : { page: 'sub', category: item.category, sub: item.sub })}
                    renderSetting={(item) => (
                      <SettingCard
                        key={item.id}
                        item={item}
                        zh={zh}
                        value={liveValues[item.id]}
                        compare={compare}
                        expert={expert}
                        open={Boolean(openDetails[item.id])}
                        onToggleDetails={() => setOpenDetails((current) => ({ ...current, [item.id]: !current[item.id] }))}
                        onChange={(value) => setValue(item.id, value, zh ? item.zh : item.en)}
                        onAction={() => {
                          log(zh ? `执行演示动作：${item.zh}` : `Ran demo action: ${item.en}`)
                          showToast({ text: zh ? `${item.actionZh}：仅演示，未改动本机` : `${item.actionEn}: demo only` })
                        }}
                      />
                    )}
                  />
                ) : null}
                {view.page === 'category' ? (
                  <CategoryHub
                    zh={zh}
                    categoryId={view.category}
                    onOpen={(sub) => go({ page: 'sub', category: view.category, sub })}
                  />
                ) : null}
                {view.page === 'sub' ? (
                  <SubPage
                    zh={zh}
                    categoryId={view.category}
                    subId={view.sub}
                    values={liveValues}
                    compare={compare}
                    expert={expert}
                    openDetails={openDetails}
                    wifiOn={wifiOn}
                    wifiSsid={wifiSsid}
                    nearby={nearby}
                    saved={saved}
                    scanNote={scanNote}
                    newSsid={newSsid}
                    newPass={newPass}
                    showPass={showPass}
                    startup={startup}
                    copied={copied}
                    lastCheck={lastCheck}
                    checking={checking}
                    pendingUpdate={pendingUpdate}
                    onBack={() => go({ page: 'category', category: view.category })}
                    onToggleDetails={(id) => setOpenDetails((current) => ({ ...current, [id]: !current[id] }))}
                    onChange={setValue}
                    onAction={(item) => {
                      log(zh ? `执行演示动作：${item.zh}` : `Ran demo action: ${item.en}`)
                      showToast({ text: zh ? `${item.actionZh}：仅演示，未改动本机` : `${item.actionEn}: demo only` })
                    }}
                    onScan={() => {
                      setNearby([...WIFI_NETWORKS].reverse())
                      setScanNote(zh ? `已刷新，发现 ${WIFI_NETWORKS.length} 个网络` : `Refreshed, ${WIFI_NETWORKS.length} networks found`)
                      log(zh ? '已刷新 WLAN 扫描' : 'WLAN scan refreshed')
                    }}
                    onConnect={(ssid) => {
                      const previous = wifiSsid
                      setWifiOn(true)
                      setWifiSsid(ssid)
                      setValues((current) => ({ ...current, wifi: true }))
                      if (!saved.includes(ssid)) setSaved((items) => [...items, ssid])
                      remember(zh ? `已连接 ${ssid}` : `Connected to ${ssid}`, () => setWifiSsid(previous))
                      showToast({ text: zh ? `已连接 ${ssid}` : `Connected to ${ssid}` })
                    }}
                    onDisconnect={() => {
                      const previous = wifiSsid
                      setWifiSsid(null)
                      remember(zh ? '已断开 WLAN' : 'WLAN disconnected', () => setWifiSsid(previous))
                      showToast({ text: zh ? '已断开连接' : 'Disconnected' })
                    }}
                    onSsid={setNewSsid}
                    onPass={setNewPass}
                    onShowPass={() => setShowPass((v) => !v)}
                    onAddNetwork={() => {
                      if (!newSsid.trim()) return
                      const ssid = newSsid.trim()
                      setNearby((items) => (items.some((item) => item.ssid === ssid) ? items : [...items, { ssid, secure: Boolean(newPass) }]))
                      setSaved((items) => (items.includes(ssid) ? items : [...items, ssid]))
                      setNewSsid('')
                      setNewPass('')
                      log(zh ? `已加入网络 ${ssid}` : `Added network ${ssid}`)
                      showToast({ text: zh ? `已保存 ${ssid}` : `Saved ${ssid}` })
                    }}
                    onStartup={(id, on) => {
                      const previous = startup[id]
                      setStartup((current) => ({ ...current, [id]: on }))
                      const app = STARTUP_APPS.find((item) => item.id === id)
                      const label = zh ? `${app?.name ?? id} 启动项已${on ? '开启' : '关闭'}` : `${app?.nameEn ?? id} startup ${on ? 'on' : 'off'}`
                      remember(label, () => setStartup((current) => ({ ...current, [id]: previous })))
                      showToast(
                        {
                          text: label,
                          sticky: true,
                          undo: () => {
                            setStartup((current) => ({ ...current, [id]: previous }))
                            setToast(null)
                          },
                        },
                        8000,
                      )
                      window.setTimeout(() => setToast((current) => (current?.text === label ? null : current)), 8000)
                    }}
                    onCopy={async (path) => {
                      try {
                        await navigator.clipboard.writeText(path)
                      } catch {
                        /* clipboard may be blocked in the demo */
                      }
                      setCopied(path)
                      log(zh ? `已复制路径 ${path}` : `Copied path ${path}`)
                    }}
                    onCheck={() => {
                      setChecking(true)
                      window.setTimeout(() => {
                        setChecking(false)
                        setLastCheck(nowLabel())
                        setPendingUpdate(true)
                        log(zh ? '已完成演示更新检查' : 'Demo update check finished')
                        showToast({ text: zh ? '检查完成：发现 1 项演示更新' : 'Check finished: 1 demo update found' })
                      }, 700)
                    }}
                    onInstall={() => {
                      if (!expert) {
                        showToast({ text: zh ? '安装更新需要管理员。请先打开专家模式查看说明。' : 'Installing updates needs administrator. Turn on Expert mode for the note.' })
                        log(zh ? '安装更新被拦截：需要管理员' : 'Install blocked: administrator required')
                        return
                      }
                      setPendingUpdate(false)
                      log(zh ? '已模拟安装演示更新' : 'Simulated installing the demo update')
                      showToast({ text: zh ? '已模拟安装，未改动本机' : 'Install simulated. This PC was not changed.' })
                    }}
                  />
                ) : null}
                {view.page === 'advanced' ? (
                  <AdvancedPage
                    zh={zh}
                    expert={expert}
                    onRun={(label) => {
                      log(label)
                      showToast({ text: zh ? `${label}：演示完成` : `${label}: demo finished` })
                    }}
                  />
                ) : null}
                {view.page === 'snapshots' ? (
                  <SnapshotPage zh={zh} snapshots={snapshots} onRestore={restoreSnapshot} />
                ) : null}
                {view.page === 'history' ? (
                  <HistoryPage
                    zh={zh}
                    history={history}
                    onUndo={(item) => {
                      item.undo()
                      log(zh ? `已撤销：${item.label}` : `Undid: ${item.label}`)
                      showToast({ text: zh ? '已撤销该操作' : 'Change undone' })
                    }}
                  />
                ) : null}
                {view.page === 'audit' ? <AuditPage zh={zh} audit={audit} /> : null}
                {view.page === 'appsettings' ? (
                  <AppSettingsPage
                    zh={zh}
                    theme={theme}
                    accent={accent}
                    density={density}
                    material={material}
                    scale={scale}
                    lang={lang}
                    onTheme={(next) => {
                      onTheme(next)
                      setValues((current) => ({ ...current, dark: next === 'dark', themeMode: next }))
                    }}
                    onAccent={(next) => {
                      onAccent(next)
                      setValues((current) => ({ ...current, accent: next }))
                    }}
                    onDensity={setDensity}
                    onMaterial={setMaterial}
                    onScale={setScale}
                    onLang={onLang}
                  />
                ) : null}
              </div>
              {compare ? (
                <aside className="live-compare">
                  <h4>{zh ? '原生 Win11 路径对照' : 'Native Windows 11 path'}</h4>
                  <p>
                    {zh
                      ? '左侧是 Rudderset 演示里的可操作项。右侧列出对应的原生设置路径，方便看出哪些能在应用内完成，哪些只读或需要跳转。'
                      : 'The left side is the Rudderset demo. The right side lists the matching native Settings path, including read-only and jump-out items.'}
                  </p>
                  <ul>
                    {compareItems(view).map((item) => (
                      <li key={item.id}>
                        <strong>{zh ? item.zh : item.en}</strong>
                        <span>{zh ? item.nativeZh : item.nativeEn}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              ) : null}
            </div>
          </section>
        </div>
      )}

      {toast ? (
        <div className="live-toast" role="status">
          <span>{toast.text}</span>
          {toast.undo ? (
            <button type="button" onClick={toast.undo}>
              {zh ? '撤销' : 'Undo'}
            </button>
          ) : null}
          <button type="button" className="live-toast-close" onClick={() => setToast(null)} aria-label={zh ? '关闭提示' : 'Dismiss'}>
            ×
          </button>
        </div>
      ) : null}
    </div>
  )
}

function NavBtn({
  active,
  onClick,
  label,
  badge,
}: {
  active: boolean
  onClick: () => void
  label: string
  badge?: number
}) {
  return (
    <button type="button" className={active ? 'is-active' : ''} onClick={onClick}>
      <span>{label}</span>
      {badge != null ? <b>{badge}</b> : null}
    </button>
  )
}

function pageTitle(view: View, zh: boolean) {
  if (view.page === 'home') return zh ? '系统概览' : 'Home'
  if (view.page === 'replace') return zh ? '一键替代 Win11 设置' : 'Replace Win11 Settings'
  if (view.page === 'search') return zh ? '全局智能搜索' : 'Smart search'
  if (view.page === 'advanced') return zh ? '高级系统管理' : 'Advanced management'
  if (view.page === 'snapshots') return zh ? '配置快照与恢复' : 'Snapshots & restore'
  if (view.page === 'history') return zh ? '操作历史' : 'History'
  if (view.page === 'audit') return zh ? '安全审计日志' : 'Audit log'
  if (view.page === 'appsettings') return zh ? '软件设置' : 'App settings'
  if (view.page === 'category' || view.page === 'sub') {
    const category = findCategory(view.category)
    return category ? (zh ? category.zh : category.en) : ''
  }
  return 'Rudderset'
}

function pageSubtitle(view: View, zh: boolean) {
  if (view.page === 'home') return zh ? '设备状态、快捷控制与最近操作' : 'Device status, quick controls, and recent actions'
  if (view.page === 'replace') return zh ? '可逆接管设置入口，失败时可恢复' : 'Reversible takeover of the Settings entry'
  if (view.page === 'search') return zh ? '支持中文、拼音和英文关键词' : 'Chinese, pinyin, and English keywords'
  if (view.page === 'appsettings') return zh ? 'Rudderset 自身偏好，窗口关闭行为、字体主题、语言与版本更新' : 'Rudderset preferences for appearance, language, and updates'
  if (view.page === 'category' || view.page === 'sub') {
    const category = findCategory(view.category)
    return category ? (zh ? category.descZh : category.descEn) : ''
  }
  return zh ? '演示数据只保存在当前页面' : 'Demo data stays on this page'
}

function compareItems(view: View) {
  if (view.page === 'sub') return SETTINGS.filter((item) => item.category === view.category && item.sub === view.sub)
  if (view.page === 'category') return SETTINGS.filter((item) => item.category === view.category).slice(0, 8)
  if (view.page === 'replace') return SETTINGS.filter((item) => item.category === 'replace')
  return SETTINGS.slice(0, 6)
}

function HomePage({
  zh,
  values,
  history,
  snapshots,
  onToggle,
  onOpen,
}: {
  zh: boolean
  values: Record<string, string | boolean>
  history: HistoryItem[]
  snapshots: Snapshot[]
  onToggle: (id: string, label: string) => void
  onOpen: (view: View) => void
}) {
  return (
    <div className="live-stack">
      <div className="live-cards">
        <article><span>{zh ? '夜间模式' : 'Night light'}</span><strong>{values.night ? (zh ? '开' : 'On') : zh ? '关' : 'Off'}</strong></article>
        <article><span>WLAN</span><strong>{values.wifi ? (zh ? '已连接' : 'Connected') : zh ? '关闭' : 'Off'}</strong></article>
        <article><span>{zh ? '快照' : 'Snapshots'}</span><strong data-testid="snapshot-count">{snapshots.length}</strong></article>
        <article><span>Win + I</span><strong>{values.winI ? (zh ? '已接管' : 'Taken over') : zh ? '未接管' : 'Off'}</strong></article>
      </div>
      <div className="live-quick">
        <button type="button" onClick={() => onToggle('night', zh ? '夜间模式' : 'Night light')}>{zh ? '切换夜间模式' : 'Toggle night light'}</button>
        <button type="button" onClick={() => onToggle('wifi', 'WLAN')}>{zh ? '切换 WLAN' : 'Toggle WLAN'}</button>
        <button type="button" onClick={() => onOpen({ page: 'category', category: 'system' })}>{zh ? '打开系统' : 'Open System'}</button>
        <button type="button" onClick={() => onOpen({ page: 'snapshots' })}>{zh ? '查看快照' : 'View snapshots'}</button>
      </div>
      <section className="live-panel">
        <h4>{zh ? '最近操作' : 'Recent actions'}</h4>
        {history.length === 0 ? <p>{zh ? '还没有更改。切换任意设置后会出现在这里。' : 'No changes yet. Toggle a setting to record one.'}</p> : (
          <ul>{history.slice(0, 5).map((item) => <li key={item.id}><time>{item.at}</time> {item.label}</li>)}</ul>
        )}
      </section>
    </div>
  )
}

function ReplacePage({
  zh,
  values,
  onChange,
  expert,
}: {
  zh: boolean
  values: Record<string, string | boolean>
  onChange: (id: string, value: string | boolean, label: string) => void
  expert: boolean
}) {
  const items = SETTINGS.filter((item) => item.category === 'replace')
  return (
    <div className="live-stack">
      <p className="live-note">
        {zh
          ? '修改前会先留下快照。接管只在演示运行期间生效，关闭后恢复原来的 Win + I，并且绝不替换受保护的 SystemSettings.exe。'
          : 'A snapshot is kept before each change. Takeover lasts only for the demo, Win + I is restored when turned off, and SystemSettings.exe is never replaced.'}
      </p>
      {items.map((item) => (
        <SettingCard
          key={item.id}
          item={item}
          zh={zh}
          value={values[item.id]}
          compare={false}
          expert={expert}
          open
          onToggleDetails={() => undefined}
          onChange={(value) => onChange(item.id, value, zh ? item.zh : item.en)}
          onAction={() => undefined}
        />
      ))}
    </div>
  )
}

function SearchPage({
  zh,
  query,
  results,
  recent,
  diagOpen,
  onDiag,
  onPick,
  onOpen,
  renderSetting,
}: {
  zh: boolean
  query: string
  results: PreviewSetting[]
  recent: string[]
  diagOpen: boolean
  onDiag: () => void
  onPick: (text: string) => void
  onOpen: (item: PreviewSetting) => void
  renderSetting: (item: PreviewSetting) => ReactNode
}) {
  const suggestions = zh ? ['夜间模式', 'yejian', 'dark', 'wifi', 'startup', '任务栏'] : ['night', 'yejian', 'dark', 'wifi', 'startup', 'taskbar']
  if (!query.trim()) {
    return (
      <div className="live-stack">
        <section className="live-panel">
          <h4>{zh ? '推荐搜索' : 'Suggested searches'}</h4>
          <div className="live-chips">
            {suggestions.map((item) => (
              <button key={item} type="button" onClick={() => onPick(item)}>{item}</button>
            ))}
          </div>
        </section>
        <section className="live-panel">
          <h4>{zh ? '最近使用' : 'Recent'}</h4>
          {recent.length === 0 ? <p>{zh ? '还没有搜索记录。' : 'No recent searches.'}</p> : (
            <div className="live-chips">
              {recent.map((item) => (
                <button key={item} type="button" onClick={() => onPick(item)}>{item}</button>
              ))}
            </div>
          )}
        </section>
        <section className="live-panel">
          <button type="button" className="live-link" onClick={onDiag}>
            {diagOpen ? (zh ? '收起检索诊断' : 'Hide search diagnostics') : zh ? '检索诊断' : 'Search diagnostics'}
          </button>
          {diagOpen ? (
            <p>{zh ? '检索会匹配标题、说明、拼音和英文关键词，并立即过滤全部演示设置。' : 'Search matches titles, descriptions, pinyin, and English keywords across every demo setting.'}</p>
          ) : null}
        </section>
      </div>
    )
  }
  return (
    <div className="live-stack">
      <p className="live-note">{zh ? `找到 ${results.length} 项` : `${results.length} matches`}</p>
      {results.length === 0 ? <p>{zh ? '没有匹配的设置。试试 yejian、dark、wifi 或 startup。' : 'No matches. Try yejian, dark, wifi, or startup.'}</p> : results.map((item) => (
        <div key={item.id}>
          {renderSetting(item)}
          {item.category !== 'replace' ? (
            <button type="button" className="live-link" onClick={() => onOpen(item)}>
              {zh ? '打开所在页面' : 'Open page'}
            </button>
          ) : null}
        </div>
      ))}
    </div>
  )
}

function CategoryHub({ zh, categoryId, onOpen }: { zh: boolean; categoryId: string; onOpen: (sub: string) => void }) {
  const category = findCategory(categoryId)
  if (!category) return null
  return (
    <div className="live-stack">
      <div className="live-hub-head">
        <div>
          <h4>{zh ? category.zh : category.en}</h4>
          <p>{zh ? '选择一个子分类查看设置，布局与 Windows 11 设置一致。' : 'Choose a subcategory. The layout follows Windows 11 Settings.'}</p>
        </div>
      </div>
      {category.subs.map((sub) => (
        <button key={sub.id} type="button" className="live-hub" onClick={() => onOpen(sub.id)}>
          <span>
            <strong>{zh ? sub.zh : sub.en}</strong>
            <em>{zh ? sub.descZh : sub.descEn}</em>
          </span>
          <b>{sub.count} {zh ? '项' : ''}</b>
        </button>
      ))}
    </div>
  )
}

function SubPage(props: {
  zh: boolean
  categoryId: string
  subId: string
  values: Record<string, string | boolean>
  compare: boolean
  expert: boolean
  openDetails: Record<string, boolean>
  wifiOn: boolean
  wifiSsid: string | null
  nearby: { ssid: string; secure: boolean }[]
  saved: string[]
  scanNote: string
  newSsid: string
  newPass: string
  showPass: boolean
  startup: Record<string, boolean>
  copied: string | null
  lastCheck: string | null
  checking: boolean
  pendingUpdate: boolean
  onBack: () => void
  onToggleDetails: (id: string) => void
  onChange: (id: string, value: string | boolean, label: string) => void
  onAction: (item: PreviewSetting) => void
  onScan: () => void
  onConnect: (ssid: string) => void
  onDisconnect: () => void
  onSsid: (value: string) => void
  onPass: (value: string) => void
  onShowPass: () => void
  onAddNetwork: () => void
  onStartup: (id: string, on: boolean) => void
  onCopy: (path: string) => void
  onCheck: () => void
  onInstall: () => void
}) {
  const category = findCategory(props.categoryId)
  const sub = findSub(props.categoryId, props.subId)
  const items = SETTINGS.filter((item) => item.category === props.categoryId && item.sub === props.subId)
  if (!category || !sub) return null
  return (
    <div className="live-stack">
      <div className="live-crumb">
        <button type="button" onClick={props.onBack}>{props.zh ? '← 返回' : '← Back'}</button>
        <span>{props.zh ? category.zh : category.en}</span>
        <strong>{props.zh ? sub.zh : sub.en}</strong>
        <em>{items.length} {props.zh ? '项' : 'items'}</em>
      </div>

      {props.categoryId === 'network' && props.subId === 'wlan' ? (
        <WlanPanel {...props} />
      ) : null}
      {props.categoryId === 'apps' && props.subId === 'startup' ? (
        <StartupPanel zh={props.zh} startup={props.startup} copied={props.copied} onStartup={props.onStartup} onCopy={props.onCopy} />
      ) : null}
      {props.categoryId === 'update' && props.subId === 'check' ? (
        <section className="live-panel">
          <button type="button" className="live-primary" onClick={props.onCheck} disabled={props.checking}>
            {props.checking ? (props.zh ? '正在检查…' : 'Checking…') : props.zh ? '检查更新' : 'Check for updates'}
          </button>
          <p>{props.lastCheck ? (props.zh ? `上次检查：${props.lastCheck}` : `Last checked: ${props.lastCheck}`) : props.zh ? '尚未检查' : 'Not checked yet'}</p>
          {props.pendingUpdate ? <p>{props.zh ? '待安装：演示累积更新' : 'Pending: demo cumulative update'}</p> : null}
        </section>
      ) : null}
      {props.categoryId === 'update' && props.subId === 'install' ? (
        <section className="live-panel">
          <button type="button" className="live-primary" onClick={props.onInstall}>
            {props.zh ? '安装更新（需管理员）' : 'Install updates (administrator)'}
          </button>
          <p>{props.zh ? '标准模式下不会提权。打开专家模式后可模拟安装。' : 'Standard mode does not elevate. Expert mode can simulate the install.'}</p>
        </section>
      ) : null}

      {items.map((item) => (
        <SettingCard
          key={item.id}
          item={item}
          zh={props.zh}
          value={props.values[item.id]}
          compare={props.compare}
          expert={props.expert}
          open={Boolean(props.openDetails[item.id])}
          onToggleDetails={() => props.onToggleDetails(item.id)}
          onChange={(value) => props.onChange(item.id, value, props.zh ? item.zh : item.en)}
          onAction={() => props.onAction(item)}
        />
      ))}
    </div>
  )
}

function WlanPanel(props: {
  zh: boolean
  wifiOn: boolean
  wifiSsid: string | null
  nearby: { ssid: string; secure: boolean }[]
  saved: string[]
  scanNote: string
  newSsid: string
  newPass: string
  showPass: boolean
  onScan: () => void
  onConnect: (ssid: string) => void
  onDisconnect: () => void
  onSsid: (value: string) => void
  onPass: (value: string) => void
  onShowPass: () => void
  onAddNetwork: () => void
}) {
  return (
    <section className="live-panel">
      <h4>{props.zh ? 'WLAN 无线网络连接' : 'WLAN'}</h4>
      <p>{props.wifiOn && props.wifiSsid ? (props.zh ? `当前：已连接 ${props.wifiSsid}` : `Connected to ${props.wifiSsid}`) : props.zh ? '当前：未连接' : 'Not connected'}</p>
      <div className="live-quick">
        <button type="button" onClick={props.onScan}>{props.zh ? '刷新扫描' : 'Scan again'}</button>
        <button type="button" onClick={props.onDisconnect} disabled={!props.wifiSsid}>{props.zh ? '断开' : 'Disconnect'}</button>
      </div>
      {props.scanNote ? <p>{props.scanNote}</p> : null}
      <h5>{props.zh ? '附近的网络' : 'Nearby networks'}</h5>
      <ul className="live-net">
        {props.nearby.map((item) => (
          <li key={item.ssid}>
            <span>{item.ssid}</span>
            <button type="button" onClick={() => props.onConnect(item.ssid)}>
              {item.secure ? (props.zh ? '连接' : 'Connect') : props.zh ? '连接并加入' : 'Connect'}
            </button>
          </li>
        ))}
      </ul>
      <h5>{props.zh ? '已保存的配置' : 'Saved networks'}</h5>
      <ul className="live-net">
        {props.saved.map((ssid) => (
          <li key={ssid}>
            <span>{ssid}</span>
            <button type="button" onClick={() => props.onConnect(ssid)}>{props.zh ? '连接' : 'Connect'}</button>
          </li>
        ))}
      </ul>
      <h5>{props.zh ? '加入新网络' : 'Add a network'}</h5>
      <div className="live-form">
        <input value={props.newSsid} onChange={(e) => props.onSsid(e.target.value)} placeholder={props.zh ? '网络名称 (SSID)' : 'Network name (SSID)'} />
        <input value={props.newPass} onChange={(e) => props.onPass(e.target.value)} type={props.showPass ? 'text' : 'password'} placeholder={props.zh ? '密码' : 'Password'} />
        <button type="button" onClick={props.onShowPass}>{props.showPass ? (props.zh ? '隐藏' : 'Hide') : props.zh ? '显示' : 'Show'}</button>
        <button type="button" className="live-primary" onClick={props.onAddNetwork}>{props.zh ? '加入' : 'Add'}</button>
      </div>
    </section>
  )
}

function StartupPanel({
  zh,
  startup,
  copied,
  onStartup,
  onCopy,
}: {
  zh: boolean
  startup: Record<string, boolean>
  copied: string | null
  onStartup: (id: string, on: boolean) => void
  onCopy: (path: string) => void
}) {
  return (
    <section className="live-panel">
      <h4>{zh ? '启动应用' : 'Startup apps'}</h4>
      <ul className="live-startups">
        {STARTUP_APPS.map((app) => (
          <li key={app.id}>
            <div>
              <strong>{zh ? app.name : app.nameEn}</strong>
              <span>{zh ? app.publisher : app.publisherEn} · {zh ? `启动影响 ${app.impactZh}` : `Impact ${app.impactEn}`}</span>
              <code>{app.path}</code>
            </div>
            <button type="button" onClick={() => onCopy(app.path)}>{copied === app.path ? (zh ? '已复制' : 'Copied') : zh ? '复制路径' : 'Copy path'}</button>
            <button
              type="button"
              className={`live-switch ${startup[app.id] ? 'is-on' : ''}`}
              role="switch"
              aria-checked={startup[app.id]}
              aria-label={zh ? app.name : app.nameEn}
              onClick={() => onStartup(app.id, !startup[app.id])}
            >
              <i />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function SettingCard({
  item,
  zh,
  value,
  compare,
  expert,
  open,
  onToggleDetails,
  onChange,
  onAction,
}: {
  item: PreviewSetting
  zh: boolean
  value: string | boolean
  compare: boolean
  expert: boolean
  open: boolean
  onToggleDetails: () => void
  onChange: (value: string | boolean) => void
  onAction: () => void
}) {
  return (
    <article className="live-setting">
      <div className="live-setting-main">
        <div>
          <strong>{zh ? item.zh : item.en}</strong>
          <span className={`live-status is-${item.status.toLowerCase()}`}>{item.status}</span>
          <p>
            {item.kind === 'toggle' && (item.descZh.startsWith('当前') || item.descEn.startsWith('Currently'))
              ? zh
                ? `当前：${value ? '开启' : '关闭'}`
                : `Currently ${value ? 'on' : 'off'}`
              : zh
                ? item.descZh
                : item.descEn}
          </p>
          <em>{zh ? item.riskZh : item.riskEn}</em>
        </div>
        <div className="live-setting-control">
          {item.kind === 'toggle' ? (
            <button
              type="button"
              className={`live-switch ${value ? 'is-on' : ''}`}
              role="switch"
              aria-checked={Boolean(value)}
              aria-label={zh ? item.zh : item.en}
              onClick={() => onChange(!value)}
            >
              <i />
            </button>
          ) : null}
          {item.kind === 'select' ? (
            <select value={String(value)} aria-label={zh ? item.zh : item.en} onChange={(e) => onChange(e.target.value)}>
              {item.options?.map((option) => (
                <option key={option.id} value={option.id}>{zh ? option.zh : option.en}</option>
              ))}
            </select>
          ) : null}
          {item.kind === 'readonly' ? <span className="live-readonly">{String(value)}</span> : null}
          {item.kind === 'action' ? (
            <button type="button" className="live-primary" onClick={onAction}>{zh ? item.actionZh : item.actionEn}</button>
          ) : null}
        </div>
      </div>
      {compare ? <p className="live-native">{zh ? item.nativeZh : item.nativeEn}</p> : null}
      <button type="button" className="live-link" onClick={onToggleDetails}>
        {open ? (zh ? '收起详情' : 'Hide details') : zh ? '详情' : 'Details'}
      </button>
      {open ? (
        <div className="live-details">
          <p>{zh ? `原生路径：${item.nativeZh}` : `Native path: ${item.nativeEn}`}</p>
          {expert ? <p>{zh ? `检索词：${item.keys.join('、')}` : `Search keys: ${item.keys.join(', ')}`}</p> : null}
        </div>
      ) : null}
    </article>
  )
}

function AdvancedPage({ zh, expert, onRun }: { zh: boolean; expert: boolean; onRun: (label: string) => void }) {
  const actions = zh
    ? ['刷新 DNS 缓存', '重启资源管理器', '重建图标缓存']
    : ['Flush DNS cache', 'Restart Explorer', 'Rebuild icon cache']
  return (
    <div className="live-stack">
      <p className="live-note">{zh ? '这些是演示维护动作，只会写入审计日志，不会改动你的电脑。' : 'These maintenance actions are simulated and only write to the audit log.'}</p>
      {actions.map((label) => (
        <button key={label} type="button" className="live-hub" onClick={() => onRun(label)}>
          <span><strong>{label}</strong><em>{expert ? (zh ? '专家模式：显示为受控操作' : 'Expert mode: shown as a managed action') : zh ? '标准模式可直接演示' : 'Available in the standard demo'}</em></span>
        </button>
      ))}
    </div>
  )
}

function SnapshotPage({ zh, snapshots, onRestore }: { zh: boolean; snapshots: Snapshot[]; onRestore: (snap: Snapshot) => void }) {
  return (
    <div className="live-stack">
      <p className="live-note">{zh ? '每次在预览里改设置，都会留下一份可恢复快照。' : 'Each preview change leaves a restorable snapshot.'}</p>
      {snapshots.length === 0 ? <p>{zh ? '还没有快照。' : 'No snapshots yet.'}</p> : snapshots.map((snap) => (
        <article key={snap.id} className="live-setting">
          <div className="live-setting-main">
            <div>
              <strong>{snap.label}</strong>
              <p>{snap.at}</p>
            </div>
            <button type="button" className="live-primary" onClick={() => onRestore(snap)}>{zh ? '恢复快照' : 'Restore snapshot'}</button>
          </div>
        </article>
      ))}
    </div>
  )
}

function HistoryPage({ zh, history, onUndo }: { zh: boolean; history: HistoryItem[]; onUndo: (item: HistoryItem) => void }) {
  return (
    <div className="live-stack">
      {history.length === 0 ? <p>{zh ? '还没有操作记录。' : 'No history yet.'}</p> : history.map((item) => (
        <article key={item.id} className="live-setting">
          <div className="live-setting-main">
            <div>
              <strong>{item.label}</strong>
              <p>{item.at}</p>
            </div>
            <button type="button" className="live-primary" onClick={() => onUndo(item)}>{zh ? '撤销' : 'Undo'}</button>
          </div>
        </article>
      ))}
    </div>
  )
}

function AuditPage({ zh, audit }: { zh: boolean; audit: AuditItem[] }) {
  return (
    <div className="live-stack">
      <p className="live-note">{zh ? '这里记录预览中的模拟操作。' : 'Simulated preview actions are recorded here.'}</p>
      <ul className="live-audit">
        {audit.map((item) => (
          <li key={item.id}><time>{item.at}</time> {item.text}</li>
        ))}
      </ul>
    </div>
  )
}

function AppSettingsPage({
  zh,
  theme,
  accent,
  density,
  material,
  scale,
  lang,
  onTheme,
  onAccent,
  onDensity,
  onMaterial,
  onScale,
  onLang,
}: {
  zh: boolean
  theme: Theme
  accent: Accent
  density: 'standard' | 'compact'
  material: 'glass' | 'frost'
  scale: '90' | '100' | '110' | '120'
  lang: Lang
  onTheme: (theme: Theme) => void
  onAccent: (accent: Accent) => void
  onDensity: (density: 'standard' | 'compact') => void
  onMaterial: (material: 'glass' | 'frost') => void
  onScale: (scale: '90' | '100' | '110' | '120') => void
  onLang: (lang: Lang) => void
}) {
  return (
    <div className="live-stack">
      <section className="live-panel">
        <h4>{zh ? '主题模式' : 'Theme'}</h4>
        <div className="live-seg">
          <button type="button" className={theme === 'light' ? 'is-on' : ''} onClick={() => onTheme('light')}>{zh ? '浅色' : 'Light'}</button>
          <button type="button" className={theme === 'dark' ? 'is-on' : ''} onClick={() => onTheme('dark')}>{zh ? '深色' : 'Dark'}</button>
        </div>
      </section>
      <section className="live-panel">
        <h4>{zh ? '强调色' : 'Accent color'}</h4>
        <div className="live-accent-row">
          {ACCENTS.map((item) => (
            <button key={item.id} type="button" className={accent === item.id ? 'is-on' : ''} onClick={() => onAccent(item.id)}>
              <i style={{ background: item.swatch }} />
              {zh ? ACCENT_NAMES[item.id].zh : ACCENT_NAMES[item.id].en}
            </button>
          ))}
        </div>
      </section>
      <section className="live-panel">
        <h4>{zh ? '材质风格' : 'Material'}</h4>
        <div className="live-seg">
          <button type="button" className={material === 'glass' ? 'is-on' : ''} onClick={() => onMaterial('glass')}>{zh ? '柔光玻璃' : 'Soft glass'}</button>
          <button type="button" className={material === 'frost' ? 'is-on' : ''} onClick={() => onMaterial('frost')}>{zh ? '轻透磨砂' : 'Light frost'}</button>
        </div>
      </section>
      <section className="live-panel">
        <h4>{zh ? '界面密度' : 'Density'}</h4>
        <div className="live-seg">
          <button type="button" className={density === 'standard' ? 'is-on' : ''} onClick={() => onDensity('standard')}>{zh ? '标准' : 'Standard'}</button>
          <button type="button" className={density === 'compact' ? 'is-on' : ''} onClick={() => onDensity('compact')}>{zh ? '紧凑' : 'Compact'}</button>
        </div>
      </section>
      <section className="live-panel">
        <h4>{zh ? '字体缩放' : 'Font scale'}</h4>
        <div className="live-seg">
          {(['90', '100', '110', '120'] as const).map((item) => (
            <button key={item} type="button" className={scale === item ? 'is-on' : ''} onClick={() => onScale(item)}>{item}%</button>
          ))}
        </div>
      </section>
      <section className="live-panel">
        <h4>{zh ? '语言' : 'Language'}</h4>
        <div className="live-seg">
          <button type="button" className={lang === 'zh' ? 'is-on' : ''} onClick={() => onLang('zh')}>简体中文</button>
          <button type="button" className={lang === 'en' ? 'is-on' : ''} onClick={() => onLang('en')}>English</button>
        </div>
      </section>
    </div>
  )
}
