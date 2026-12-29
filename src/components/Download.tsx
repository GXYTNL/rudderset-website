import { useState } from 'react'
import { t } from '../i18n'
import type { Lang } from '../prefs'
import {
  formatBytes,
  formatDate,
  portableHref,
  releasesHref,
  setupHref,
  type ReleaseInfo,
} from '../release'

export function Download({
  lang,
  release,
  loading,
}: {
  lang: Lang
  release: ReleaseInfo | null
  loading: boolean
}) {
  const s = t(lang)
  const setupName = release?.setup?.name ?? 'Rudderset-Setup.exe'
  const portableName = release?.portable?.name ?? 'Rudderset-portable-win-x64.zip'
  const setupCmd = `Get-FileHash .\\${setupName} -Algorithm SHA256`
  const portableCmd = `Get-FileHash .\\${portableName} -Algorithm SHA256`

  return (
    <section id="download" className="section">
      <div className="wrap">
        <p className="kicker">{s.downloadKicker}</p>
        <h2>{s.downloadTitle}</h2>
        <p className="lead">{s.downloadLead}</p>

        <div className="glass mt-6 rounded-[20px] p-5">
          {loading ? (
            <p className="m-0" style={{ color: 'var(--text-secondary)' }}>
              {s.checking}
            </p>
          ) : (
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {s.latestVersion}
                </div>
                <div className="text-2xl font-semibold">
                  {release?.fromApi && release.version ? `v${release.version}` : 'GitHub Releases'}
                </div>
              </div>
              {release?.publishedAt ? (
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {s.publishedAt} {formatDate(release.publishedAt, lang)}
                </div>
              ) : null}
            </div>
          )}
          {!loading && release && !release.fromApi ? (
            <p className="mb-0 mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.fallbackNote}
            </p>
          ) : null}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0">{s.setupName}</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.setupDesc}
            </p>
            {release?.setup ? (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {release.setup.name}
                {release.setup.size ? ` · ${formatBytes(release.setup.size, lang)}` : ''}
              </p>
            ) : null}
            <a className="btn btn-primary btn-block no-underline" href={setupHref(release)}>
              {s.downloadSetup}
            </a>
          </article>
          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0">{s.portableName}</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.portableDesc}
            </p>
            {release?.portable ? (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {release.portable.name}
                {release.portable.size ? ` · ${formatBytes(release.portable.size, lang)}` : ''}
              </p>
            ) : null}
            <a className="btn btn-secondary btn-block no-underline" href={portableHref(release)}>
              {s.downloadPortable}
            </a>
          </article>
        </div>

        <div className="mt-4">
          <a className="btn btn-ghost no-underline" href={releasesHref()}>
            {s.allReleases}
          </a>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0">{s.requirements}</h3>
            <ul className="mb-0 pl-5" style={{ color: 'var(--text-secondary)' }}>
              <li>{s.reqOs}</li>
              <li>{s.reqStack}</li>
              <li>{s.reqLicense}</li>
              <li>{s.reqWebview}</li>
            </ul>
            <p className="mb-0 mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>
              {s.smartscreen}
            </p>
          </article>
          <article className="glass rounded-[20px] p-5">
            <h3 className="mt-0">{s.hashTitle}</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {s.hashLead}
            </p>
            <HashBlock lang={lang} command={setupCmd} hash={release?.setup?.sha256 ?? null} />
            <div className="h-3" />
            <HashBlock lang={lang} command={portableCmd} hash={release?.portable?.sha256 ?? null} />
          </article>
        </div>
      </div>
    </section>
  )
}

function HashBlock({
  lang,
  command,
  hash,
}: {
  lang: Lang
  command: string
  hash: string | null
}) {
  const s = t(lang)
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div>
      {hash ? (
        <code
          className="hash-line mb-2 block rounded-lg px-3 py-2 text-xs"
          style={{ background: 'var(--bg-input)', fontFamily: 'var(--font-mono)' }}
        >
          {hash}
        </code>
      ) : null}
      <div className="flex flex-col gap-2">
        <code
          className="hash-line block min-w-0 flex-1 rounded-lg px-3 py-3 text-xs"
          style={{ background: 'var(--bg-input)', fontFamily: 'var(--font-mono)' }}
        >
          {command}
        </code>
        <button type="button" className="btn btn-secondary" onClick={copy}>
          {copied ? s.copied : s.copyCmd}
        </button>
      </div>
    </div>
  )
}
