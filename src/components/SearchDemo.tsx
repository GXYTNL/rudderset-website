import { useEffect, useMemo, useRef, useState } from 'react'
import { SEARCH_ITEMS } from '../data'
import { statusClass, statusLabel, t } from '../i18n'
import type { Lang } from '../prefs'
import { highlight, matchItem } from '../search'

export function SearchDemo({ lang }: { lang: Lang }) {
  const s = t(lang)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
      if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        setQuery('')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(
    () => SEARCH_ITEMS.filter((item) => matchItem(item, query)).slice(0, 8),
    [query],
  )

  return (
    <div className="glass rounded-[20px] p-4 md:p-6">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="m-0 text-xl font-semibold">{s.searchDemoTitle}</h3>
          <p className="mt-1 mb-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {s.searchDemoLead}
          </p>
        </div>
        <p className="m-0 text-xs" style={{ color: 'var(--text-muted)' }}>
          {s.searchHint}
        </p>
      </div>
      <label className="sr-only" htmlFor="mini-search">
        {s.searchPlaceholder}
      </label>
      <div
        className="search-shell flex items-center gap-2 rounded-xl border px-3"
        style={{ background: 'var(--bg-input)', borderColor: 'var(--border-strong)' }}
      >
        <span aria-hidden="true">⌕</span>
        <input
          id="mini-search"
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={s.searchPlaceholder}
          className="min-h-12 w-full border-0 bg-transparent text-base outline-none"
          style={{ color: 'var(--text)' }}
          autoComplete="off"
        />
        <kbd
          className="hidden shrink-0 whitespace-nowrap rounded-md border px-2 py-1 text-xs sm:inline"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          Ctrl K
        </kbd>
      </div>
      <ul className="mt-3 mb-0 list-none space-y-2 p-0">
        {results.length === 0 ? (
          <li className="rounded-xl px-3 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {s.searchEmpty}
          </li>
        ) : (
          results.map((item) => {
            const title = lang === 'zh' ? item.zh : item.en
            const parts = highlight(title, query)
            return (
              <li
                key={item.id}
                className="rounded-xl border px-3 py-3"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <strong>
                    {parts.map((part, i) =>
                      part.hit ? <mark key={i} className="hit">{part.text}</mark> : <span key={i}>{part.text}</span>,
                    )}
                  </strong>
                  <span className={statusClass(item.status)}>{statusLabel(lang, item.status)}</span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'zh' ? item.categoryZh : item.categoryEn}
                  </span>
                </div>
                <p className="mt-1 mb-0 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {lang === 'zh' ? item.descZh : item.descEn}
                </p>
              </li>
            )
          })
        )}
      </ul>
    </div>
  )
}
