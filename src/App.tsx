import { useEffect, useState } from 'react'
import { Compare } from './components/Compare'
import { Download } from './components/Download'
import { Faq } from './components/Faq'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Legal } from './components/Legal'
import { Nav } from './components/Nav'
import { Thanks } from './components/Thanks'
import { Transparency } from './components/Transparency'
import { t } from './i18n'
import {
  applyChrome,
  loadAccent,
  loadLang,
  loadTheme,
  saveAccent,
  saveLang,
  saveTheme,
  type Accent,
  type Lang,
  type Theme,
} from './prefs'
import { fetchLatestRelease, type ReleaseInfo } from './release'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang())
  const [theme, setTheme] = useState<Theme>(() => loadTheme())
  const [accent, setAccent] = useState<Accent>(() => loadAccent())
  const [release, setRelease] = useState<ReleaseInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    applyChrome(theme, lang, accent)
    document.title =
      lang === 'zh'
        ? 'Rudderset · 为 Windows 11 而生的现代系统设置'
        : 'Rudderset · Modern system settings for Windows 11'
  }, [theme, lang, accent])

  useEffect(() => {
    let alive = true
    fetchLatestRelease().then((info) => {
      if (!alive) return
      setRelease(info)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [])

  const s = t(lang)

  return (
    <>
      <a className="skip-link" href="#main">
        {s.skip}
      </a>
      <Nav
        lang={lang}
        theme={theme}
        accent={accent}
        onLang={() => {
          const next = lang === 'zh' ? 'en' : 'zh'
          setLang(next)
          saveLang(next)
        }}
        onTheme={() => {
          const next = theme === 'dark' ? 'light' : 'dark'
          setTheme(next)
          saveTheme(next)
        }}
        onAccent={(next) => {
          setAccent(next)
          saveAccent(next)
        }}
      />
      <main id="main">
        <Hero
          lang={lang}
          theme={theme}
          accent={accent}
          onLang={(next) => {
            setLang(next)
            saveLang(next)
          }}
          onTheme={(next) => {
            setTheme(next)
            saveTheme(next)
          }}
          onAccent={(next) => {
            setAccent(next)
            saveAccent(next)
          }}
        />
        <Compare lang={lang} />
        <Features
          lang={lang}
          accent={accent}
          onAccent={(next) => {
            setAccent(next)
            saveAccent(next)
          }}
        />
        <Transparency lang={lang} />
        <Gallery lang={lang} />
        <Download lang={lang} release={release} loading={loading} />
        <Thanks lang={lang} />
        <Faq lang={lang} />
        <Legal lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
