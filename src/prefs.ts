export type Theme = 'light' | 'dark'
export type Lang = 'zh' | 'en'
export type Accent = 'blue' | 'emerald' | 'violet' | 'coral' | 'amber'

export const ACCENTS: { id: Accent; swatch: string; zh: string; en: string }[] = [
  { id: 'blue', swatch: '#0a6fd1', zh: '蓝色', en: 'Blue' },
  { id: 'emerald', swatch: '#0f7f45', zh: '翠绿', en: 'Emerald' },
  { id: 'violet', swatch: '#6446d6', zh: '紫罗兰', en: 'Violet' },
  { id: 'coral', swatch: '#c9353c', zh: '珊瑚红', en: 'Coral' },
  { id: 'amber', swatch: '#b87400', zh: '琥珀', en: 'Amber' },
]

const THEME_KEY = 'rudderset.site.theme'
const LANG_KEY = 'rudderset.site.lang'
const ACCENT_KEY = 'rudderset.site.accent'

export function loadTheme(): Theme {
  try {
    const raw = localStorage.getItem(THEME_KEY)
    if (raw === 'light' || raw === 'dark') return raw
  } catch {
    /* ignore */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function loadLang(): Lang {
  try {
    const raw = localStorage.getItem(LANG_KEY)
    if (raw === 'en' || raw === 'zh') return raw
  } catch {
    /* ignore */
  }
  return 'zh'
}

export function loadAccent(): Accent {
  try {
    const raw = localStorage.getItem(ACCENT_KEY)
    if (ACCENTS.some((a) => a.id === raw)) return raw as Accent
  } catch {
    /* ignore */
  }
  return 'blue'
}

export function saveTheme(theme: Theme) {
  try { localStorage.setItem(THEME_KEY, theme) } catch { /* ignore */ }
}

export function saveLang(lang: Lang) {
  try { localStorage.setItem(LANG_KEY, lang) } catch { /* ignore */ }
}

export function saveAccent(accent: Accent) {
  try { localStorage.setItem(ACCENT_KEY, accent) } catch { /* ignore */ }
}

export function applyChrome(theme: Theme, lang: Lang, accent: Accent) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.dataset.accent = accent
  root.lang = lang === 'zh' ? 'zh-CN' : 'en'
}
