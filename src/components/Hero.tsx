import { GITHUB_RELEASES, GITHUB_REPO } from '../data'
import { t } from '../i18n'
import type { Accent, Lang, Theme } from '../prefs'
import { LivePreview } from './LivePreview'

export function Hero({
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
  const s = t(lang)

  return (
    <section id="top" className="hero-section">
      <div className="wrap hero-copy">
        <p className="kicker">{s.slogan}</p>
        <h1>
          {lang === 'zh' ? (
            <>
              用 Rust 写的现代
              <br />
              Windows 11 设置替代工具
            </>
          ) : (
            s.heroTitle
          )}
        </h1>
        <p className="lead">{s.heroLead}</p>
        <div className="hero-actions">
          <a className="btn btn-primary no-underline" href={GITHUB_RELEASES}>
            {s.navDownloadCta}
          </a>
          <a className="btn btn-secondary no-underline" href="#demo">
            {s.heroDemo}
          </a>
          <a className="btn btn-ghost no-underline" href={GITHUB_REPO} target="_blank" rel="noreferrer">
            {s.ctaRepo}
          </a>
        </div>
      </div>
      <div className="hero-preview">
        <LivePreview lang={lang} theme={theme} accent={accent} onLang={onLang} onTheme={onTheme} onAccent={onAccent} />
        <p className="caption">{s.demoNote}</p>
      </div>
    </section>
  )
}
