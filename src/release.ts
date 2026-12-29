import { GITHUB_API_LATEST, GITHUB_LATEST, GITHUB_RELEASES } from './data'

export interface ReleaseAsset {
  name: string
  url: string
  size: number
  sha256: string | null
}

export interface ReleaseInfo {
  version: string
  publishedAt: string | null
  htmlUrl: string
  setup: ReleaseAsset | null
  portable: ReleaseAsset | null
  fromApi: boolean
}

const FALLBACK: ReleaseInfo = {
  version: '',
  publishedAt: null,
  htmlUrl: GITHUB_LATEST,
  setup: null,
  portable: null,
  fromApi: false,
}

function shaFromDigest(digest: unknown): string | null {
  if (typeof digest !== 'string') return null
  const match = digest.match(/^sha256:([0-9a-f]{64})$/i)
  return match ? match[1].toLowerCase() : null
}

function pickAsset(
  assets: Array<{ name?: string; browser_download_url?: string; size?: number; digest?: string }>,
  test: (name: string) => boolean,
): ReleaseAsset | null {
  const found = assets.find((asset) => typeof asset.name === 'string' && test(asset.name))
  if (!found?.name || !found.browser_download_url) return null
  if (!found.browser_download_url.startsWith('https://github.com/GXYTNL/Rudderset/releases/download/')) {
    return null
  }
  return {
    name: found.name,
    url: found.browser_download_url,
    size: typeof found.size === 'number' ? found.size : 0,
    sha256: shaFromDigest(found.digest),
  }
}

export async function fetchLatestRelease(): Promise<ReleaseInfo> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(GITHUB_API_LATEST, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) return FALLBACK
    const data = (await res.json()) as {
      tag_name?: string
      name?: string
      published_at?: string
      html_url?: string
      assets?: Array<{ name?: string; browser_download_url?: string; size?: number; digest?: string }>
    }
    const assets = Array.isArray(data.assets) ? data.assets : []
    const setup = pickAsset(assets, (name) => /^Rudderset-Setup-.+\.exe$/i.test(name))
    const portable = pickAsset(assets, (name) => /^Rudderset-.+-portable-win-x64\.zip$/i.test(name))
    const htmlUrl =
      typeof data.html_url === 'string' && data.html_url.startsWith('https://github.com/GXYTNL/Rudderset/releases/')
        ? data.html_url
        : GITHUB_LATEST
    return {
      version: (data.tag_name || data.name || '').replace(/^v/i, ''),
      publishedAt: data.published_at ?? null,
      htmlUrl,
      setup,
      portable,
      fromApi: true,
    }
  } catch {
    return FALLBACK
  } finally {
    window.clearTimeout(timer)
  }
}

export function setupHref(info: ReleaseInfo | null): string {
  return info?.setup?.url ?? GITHUB_LATEST
}

export function portableHref(info: ReleaseInfo | null): string {
  return info?.portable?.url ?? GITHUB_LATEST
}

export function releasesHref(): string {
  return GITHUB_RELEASES
}

export function formatBytes(size: number, lang: 'zh' | 'en'): string {
  if (!size) return ''
  const mb = size / (1024 * 1024)
  return lang === 'zh' ? `${mb.toFixed(1)} MB` : `${mb.toFixed(1)} MB`
}

export function formatDate(iso: string | null, lang: 'zh' | 'en'): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}
