import { useEffect, useState } from 'react'
import { GITHUB_RELEASES, GITHUB_REPO } from '../data'
import { t } from '../i18n'
import { ACCENTS, type Accent, type Lang, type Theme } from '../prefs'
import { BrandLogo } from './Mark'

interface NavProps {
  lang: Lang
  theme: Theme
  accent: Accent
  onLang: () => void
  onTheme: () => void
  onAccent: (accent: Accent) => void
}

export function Nav({ lang, theme, accent, onLang, onTheme, onAccent }: NavProps) {
  const s = t(lang)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  const links = [
    ['#demo', s.navDemo],
    ['#compare', s.navCompare],
    ['#features', s.navFeatures],
    ['#download', s.navDownload],
    ['#faq', s.navFaq],
  ] as const

  return (
    <div className="nav-shell">
      <header className="float-nav">
        <a href="#top" className="nav-brand" aria-label="Rudderset">
          <BrandLogo dark={theme === 'dark'} />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <AccentDots accent={accent} onAccent={onAccent} lang={lang} />
          <button type="button" className="btn btn-ghost min-h-10 px-3" onClick={onTheme} aria-label={theme === 'dark' ? s.themeToLight : s.themeToDark}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button type="button" className="btn btn-ghost min-h-10 px-3" onClick={onLang}>
            {s.langSwitch}
          </button>
          <a className="btn btn-ghost min-h-10 px-3 no-underline" href={GITHUB_REPO} target="_blank" rel="noreferrer">
            {s.navGithub}
          </a>
          <a className="btn btn-primary min-h-10 px-4 no-underline" href={GITHUB_RELEASES}>
            {s.navDownloadCta}
          </a>
        </div>

        <div className="nav-mobile">
          <a className="btn btn-primary min-h-11 px-3 no-underline" href={GITHUB_RELEASES} onClick={() => setOpen(false)}>
            {s.navDownloadCta}
          </a>
          <button
            type="button"
            className="btn btn-secondary min-h-11 min-w-11 px-3"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? s.closeMenu : s.menu}
          </button>
        </div>
      </header>

      {open ? (
        <div id="mobile-menu" className="mobile-panel">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <div className="mobile-tools">
            <AccentDots accent={accent} onAccent={onAccent} lang={lang} />
            <button type="button" className="btn btn-secondary" onClick={onTheme}>
              {theme === 'dark' ? s.themeToLight : s.themeToDark}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onLang}>
              {s.langSwitch}
            </button>
            <a className="btn btn-secondary no-underline" href={GITHUB_REPO} target="_blank" rel="noreferrer">
              {s.navGithub}
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function AccentDots({
  accent,
  onAccent,
  lang,
}: {
  accent: Accent
  onAccent: (accent: Accent) => void
  lang: Lang
}) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={lang === 'zh' ? '强调色' : 'Accent color'}>
      {ACCENTS.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-label={lang === 'zh' ? item.zh : item.en}
          aria-pressed={accent === item.id}
          onClick={() => onAccent(item.id)}
          className="accent-dot rounded-full border-2"
          style={{
            background: `linear-gradient(${item.swatch}, ${item.swatch}) content-box`,
            borderColor: accent === item.id ? 'var(--text)' : 'transparent',
          }}
        />
      ))}
    </div>
  )
}
