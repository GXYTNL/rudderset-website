import type { SearchItem } from './data'

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 0; i < a.length; i++) {
    let last = i
    prev[0] = i + 1
    for (let j = 0; j < b.length; j++) {
      const cur = prev[j + 1]
      const cost = a[i] === b[j] ? 0 : 1
      prev[j + 1] = Math.min(prev[j + 1] + 1, prev[j] + 1, last + cost)
      last = cur
    }
  }
  return prev[b.length]
}

export function matchItem(item: SearchItem, raw: string): boolean {
  const q = raw.trim().toLowerCase()
  if (!q) return true
  const hay = [
    item.zh,
    item.en.toLowerCase(),
    item.pinyin,
    item.initials,
    item.categoryZh,
    item.categoryEn.toLowerCase(),
    item.descZh,
    item.descEn.toLowerCase(),
    item.id,
  ]
  if (hay.some((part) => part.toLowerCase().includes(q))) return true
  if (q.length >= 3) {
    if (levenshtein(q, item.initials) <= 1) return true
    if (item.pinyin.startsWith(q.slice(0, Math.max(3, q.length - 1)))) return true
    const en = item.en.toLowerCase().replace(/[^a-z0-9]+/g, '')
    if (en.length >= 4 && levenshtein(q.replace(/\s+/g, ''), en.slice(0, q.length + 1)) <= 1) return true
  }
  return false
}

export function highlight(text: string, raw: string): { text: string; hit: boolean }[] {
  const q = raw.trim()
  if (!q) return [{ text, hit: false }]
  const lower = text.toLowerCase()
  const needle = q.toLowerCase()
  const idx = lower.indexOf(needle)
  if (idx < 0) return [{ text, hit: false }]
  return [
    { text: text.slice(0, idx), hit: false },
    { text: text.slice(idx, idx + q.length), hit: true },
    { text: text.slice(idx + q.length), hit: false },
  ].filter((part) => part.text)
}
