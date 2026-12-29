import { useState } from 'react'
import { t } from '../i18n'
import type { Lang } from '../prefs'

export function Faq({ lang }: { lang: Lang }) {
  const s = t(lang)
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section">
      <div className="wrap">
        <p className="kicker">{s.faqKicker}</p>
        <h2>{s.faqTitle}</h2>
        <div className="mt-6 space-y-3">
          {s.faq.map((item, index) => {
            const expanded = open === index
            return (
              <article key={item.q} className="glass overflow-hidden rounded-[16px]">
                <button
                  type="button"
                  className="flex min-h-14 w-full items-center justify-between gap-3 border-0 bg-transparent px-4 py-3 text-left"
                  style={{ color: 'var(--text)' }}
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span className="font-medium">{item.q}</span>
                  <span aria-hidden="true">{expanded ? '–' : '+'}</span>
                </button>
                {expanded ? (
                  <p className="mt-0 mb-0 px-4 pb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {item.a}
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
