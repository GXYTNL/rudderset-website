import { useMemo, useState } from 'react'
import { STATUS_COUNTS, TOTAL_SETTINGS, type ImplStatus } from '../data'
import { statusClass, t } from '../i18n'
import type { Lang } from '../prefs'

const BAR_COLORS: Record<ImplStatus, string> = {
  NATIVE: '#0f7f45',
  MANAGED: '#0a6fd1',
  READ_ONLY: '#6b7384',
  URI: '#b87400',
  APP_PREFERENCE: '#6446d6',
  UNSUPPORTED: '#c9353c',
}

export function Transparency({ lang }: { lang: Lang }) {
  const s = t(lang)
  const [filter, setFilter] = useState<ImplStatus | 'ALL'>('ALL')
  const cards = useMemo(
    () => (filter === 'ALL' ? STATUS_COUNTS : STATUS_COUNTS.filter((item) => item.id === filter)),
    [filter],
  )

  return (
    <section id="honesty" className="section">
      <div className="wrap">
        <p className="kicker">{s.honestyKicker}</p>
        <h2>{s.honestyTitle}</h2>
        <p className="lead">{s.honestyLead}</p>

        <div className="glass mt-8 rounded-[20px] p-5">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <strong>{TOTAL_SETTINGS}</strong>
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {s.honestyCount}
            </span>
          </div>
          <div className="flex h-4 overflow-hidden rounded-full" role="img" aria-label={s.honestyTitle}>
            {STATUS_COUNTS.map((item) => (
              <button
                key={item.id}
                type="button"
                title={`${lang === 'zh' ? item.zh : item.en} ${item.count}`}
                onClick={() => setFilter(item.id)}
                style={{
                  width: `${(item.count / TOTAL_SETTINGS) * 100}%`,
                  background: BAR_COLORS[item.id],
                  border: 0,
                  padding: 0,
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <FilterChip active={filter === 'ALL'} onClick={() => setFilter('ALL')} label={s.honestyAll} />
            {STATUS_COUNTS.map((item) => (
              <FilterChip
                key={item.id}
                active={filter === item.id}
                onClick={() => setFilter(item.id)}
                label={`${lang === 'zh' ? item.zh : item.en} · ${item.count}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {cards.map((item) => (
            <article key={item.id} className="glass rounded-[18px] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className={statusClass(item.id)}>{lang === 'zh' ? item.zh : item.en}</span>
                <strong className="text-2xl">{item.count}</strong>
              </div>
              <p className="mb-0 mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {lang === 'zh' ? item.zhDesc : item.enDesc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      className={`btn min-h-10 px-3 text-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
