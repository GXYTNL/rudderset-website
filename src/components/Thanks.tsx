import { GITHUB_REPO } from '../data'
import type { Lang } from '../prefs'

export function Thanks({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  return (
    <section id="thanks" className="section pt-4">
      <div className="wrap">
        <a className="thanks-card" href={GITHUB_REPO} target="_blank" rel="noreferrer">
          <span className="thanks-pill">{zh ? 'Rudderset · 开源共建与致谢' : 'Rudderset · Open source and thanks'}</span>
          <span className="thanks-arrow" aria-hidden="true">
            ↗
          </span>
          <span className="thanks-avatar">
            <img src="/gxytnl-avatar.jpg" alt="GXYTNL" width={72} height={72} />
          </span>
          <span className="thanks-copy">
            <strong>GXYTNL / Rudderset</strong>
            <em>{zh ? '开源驱动，持续演进' : 'Open source, steadily improved'}</em>
            <span>
              {zh
                ? '感谢每一位提交问题、文档和代码的开源贡献者，也感谢 Rust 与 Windows 开发社区提供的工具和讨论。'
                : 'Thanks to everyone who files issues, improves docs, or sends code, and to the Rust and Windows developer communities for their tools and discussion.'}
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
