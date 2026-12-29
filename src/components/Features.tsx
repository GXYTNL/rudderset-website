import { CATEGORIES } from '../data'
import { t } from '../i18n'
import { ACCENTS, type Accent, type Lang } from '../prefs'
import { SearchDemo } from './SearchDemo'

export function Features({
  lang,
  accent,
  onAccent,
}: {
  lang: Lang
  accent: Accent
  onAccent: (accent: Accent) => void
}) {
  const s = t(lang)

  return (
    <section id="features" className="section">
      <div className="wrap">
        <p className="kicker">{s.featuresKicker}</p>
        <h2>{s.featuresTitle}</h2>
        <p className="lead">{s.featuresLead}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article className="glass rounded-[20px] p-5 md:col-span-2">
            <h3 className="mt-0 mb-2 text-xl">{s.catTitle}</h3>
            <p className="mt-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.catDesc}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.en}
                  className="rounded-xl border px-3 py-2"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
                >
                  <div className="text-sm font-medium">{lang === 'zh' ? cat.zh : cat.en}</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {cat.count}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0 mb-2 text-xl">{s.updateTitle}</h3>
            <p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.updateDesc}
            </p>
          </article>

          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0 mb-2 text-xl">{s.rollbackTitle}</h3>
            <p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.rollbackDesc}
            </p>
          </article>

          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0 mb-2 text-xl">{s.snapTitle}</h3>
            <p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.snapDesc}
            </p>
          </article>

          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0 mb-2 text-xl">{s.integTitle}</h3>
            <p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.integDesc}
            </p>
          </article>

          <article className="glass rounded-[20px] p-5 md:col-span-2">
            <h3 className="mt-0 mb-2 text-xl">{s.advTitle}</h3>
            <p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.advDesc}
            </p>
          </article>

          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0 mb-2 text-xl">{s.lookTitle}</h3>
            <p className="mt-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.lookDesc}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {ACCENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="btn btn-secondary min-h-11 px-3"
                  aria-pressed={accent === item.id}
                  onClick={() => onAccent(item.id)}
                  style={{
                    borderColor: accent === item.id ? 'var(--accent)' : 'var(--border-strong)',
                  }}
                >
                  <span className="h-3.5 w-3.5 rounded-full" style={{ background: item.swatch }} />
                  {lang === 'zh' ? item.zh : item.en}
                </button>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-4">
          <article className="glass mb-4 rounded-[20px] p-5">
            <h3 className="mt-0 mb-2 text-xl">{s.searchTitle}</h3>
            <p className="m-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.searchDesc}
            </p>
          </article>
          <SearchDemo lang={lang} />
        </div>
      </div>
    </section>
  )
}
