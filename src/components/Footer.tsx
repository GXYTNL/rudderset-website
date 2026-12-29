import { GITHUB_ISSUES, GITHUB_RELEASES, GITHUB_REPO } from '../data'
import { t } from '../i18n'
import type { Lang } from '../prefs'
import { Mark } from './Mark'

export function Footer({ lang }: { lang: Lang }) {
  const s = t(lang)
  const columns = [
    {
      title: s.footerProduct,
      links: [
        [GITHUB_RELEASES, s.footerDownload, true],
        ['#demo', s.footerDemo, false],
        ['#compare', s.footerCompare, false],
        [GITHUB_RELEASES, s.footerChangelog, true],
      ],
    },
    {
      title: s.footerDocs,
      links: [
        ['#download', s.footerStart, false],
        ['#security', s.footerSafe, false],
        ['#honesty', s.footerSnap, false],
        ['#faq', s.navFaq, false],
      ],
    },
    {
      title: s.footerProject,
      links: [
        [GITHUB_REPO, s.footerRepo, true],
        [GITHUB_ISSUES, s.footerIssues, true],
        ['https://github.com/GXYTNL/Rudderset/blob/main/LICENSE', s.footerLicenseShort, true],
      ],
    },
    {
      title: s.footerPolicy,
      links: [
        ['#privacy', s.footerPrivacy, false],
        ['#security', s.footerSecurity, false],
      ],
    },
  ] as const

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Mark size={28} />
            <strong>Rudderset</strong>
          </div>
          <p>{s.footerTag}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map(([href, label, external]) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 GXYTNL · Rudderset</span>
        <a href={GITHUB_REPO} target="_blank" rel="noreferrer">
          {s.footerMaintainer}
        </a>
      </div>
    </footer>
  )
}
