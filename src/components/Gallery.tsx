import { useEffect, useState } from 'react'
import { GALLERY } from '../data'
import { t } from '../i18n'
import type { Lang } from '../prefs'
import { WindowShot } from './WindowShot'

export function Gallery({ lang }: { lang: Lang }) {
  const s = t(lang)
  const [tab, setTab] = useState<(typeof GALLERY)[number]['id']>('home')
  const [homeTheme, setHomeTheme] = useState<'light' | 'dark'>('light')
  const current = GALLERY.find((item) => item.id === tab) ?? GALLERY[0]
  const src = current.id === 'home' ? (homeTheme === 'light' ? current.light : current.dark) : current.light

  useEffect(() => {
    const urls = [...new Set<string>(GALLERY.flatMap((item) => [item.dark, item.light]))]
    const preloaded = urls.map((url) => {
      const image = new Image()
      image.decoding = 'async'
      image.src = url
      void image.decode().catch(() => {
        // The visible image can still load normally if preloading fails.
      })
      return image
    })

    return () => {
      preloaded.length = 0
    }
  }, [])

  return (
    <section id="gallery" className="section">
      <div className="wrap">
        <p className="kicker">{s.galleryKicker}</p>
        <h2>{s.galleryTitle}</h2>
        <p className="lead">{s.galleryLead}</p>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn min-h-11 shrink-0 ${tab === item.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setTab(item.id)}
            >
              {lang === 'zh' ? item.zh : item.en}
            </button>
          ))}
        </div>

        {current.id === 'home' ? (
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              className={`btn ${homeTheme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setHomeTheme('light')}
            >
              {s.previewLight}
            </button>
            <button
              type="button"
              className={`btn ${homeTheme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setHomeTheme('dark')}
            >
              {s.previewDark}
            </button>
          </div>
        ) : null}

        <div className="mt-5">
          <WindowShot
            src={src}
            alt={lang === 'zh' ? current.zh : current.en}
            caption={`${lang === 'zh' ? current.zhCap : current.enCap} ${s.sandboxNote}`}
          />
        </div>
      </div>
    </section>
  )
}
