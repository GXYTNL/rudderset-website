import type { Lang } from '../prefs'

const ROWS = {
  zh: [
    ['搜索与响应', '本地即时离线检索，支持拼音和意图匹配。', '原生设置搜索有时偏慢，部分结果会跳到网页或旧控制面板。'],
    ['安全与可逆', '修改前可做快照，操作历史支持一键撤销。Win+I 接管只在运行期生效。', '多数改动直接写入系统，缺少统一的变更计划和回滚入口。'],
    ['透明诚实', '每项都标明原生、受控、只读或跳转，不夸大生效范围。', '界面通常不区分“已在本页改完”和“只是打开了另一页”。'],
    ['专注效率', '启动项、更新、电源和显示等常用项集中在一个轻量窗口。', '常用项分散在多个页面，并夹杂推荐内容和账号引导。'],
  ],
  en: [
    ['Search and response', 'Instant offline search with pinyin and intent matching.', 'Native search can feel slow, and some results jump to the web or older Control Panel pages.'],
    ['Safety and undo', 'Snapshots before changes, history, and one-click undo. Win+I takeover lasts only while Rudderset is running.', 'Most changes write immediately, without a shared plan or rollback path.'],
    ['Honest labels', 'Each item is marked native, managed, read-only, or a jump. Scope is not overstated.', 'The UI rarely distinguishes an in-page change from opening another page.'],
    ['Focused workflow', 'Startup, updates, power, and display sit in one light window.', 'Common items are spread across pages, with recommendations and account prompts mixed in.'],
  ],
} as const

const CARDS = {
  zh: [
    ['离线搜索', '输入中文、拼音或英文即可过滤，不必等待在线结果。'],
    ['可逆接管', 'Win+I 可改由 Rudderset 打开，退出后恢复系统默认，且不改 SystemSettings.exe。'],
    ['先看再生效', '变更先形成计划，写入后回读；失败可回滚。'],
    ['无广告窗口', '把常用系统项放在一处，界面保持克制。'],
  ],
  en: [
    ['Offline search', 'Filter with Chinese, pinyin, or English without waiting on a web result.'],
    ['Reversible takeover', 'Win+I can open Rudderset, then return to the system default on exit. SystemSettings.exe stays untouched.'],
    ['Plan, then apply', 'Changes are planned first and read back after writing. Failures can roll back.'],
    ['A quiet window', 'Common system items stay in one place, without promotional clutter.'],
  ],
} as const

export function Compare({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  return (
    <section id="compare" className="section">
      <div className="wrap">
        <p className="kicker">{zh ? '对比' : 'Compare'}</p>
        <h2>{zh ? '和原生 Windows 11 设置的区别与优点' : 'How Rudderset differs from native Windows 11 Settings'}</h2>
        <p className="lead">
          {zh
            ? '下面按实际能力对照，不把尚未覆盖的系统页写成已经替代。'
            : 'The comparison stays with current capabilities and does not claim pages that still open Windows Settings.'}
        </p>

        <div className="compare-table-wrap glass">
          <table className="compare-table">
            <thead>
              <tr>
                <th>{zh ? '方面' : 'Area'}</th>
                <th>Rudderset</th>
                <th>{zh ? '原生 Windows 11 设置' : 'Native Windows 11 Settings'}</th>
              </tr>
            </thead>
            <tbody>
              {ROWS[lang].map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="compare-stack">
          {ROWS[lang].map((row) => (
            <article key={row[0]} className="glass">
              <h3>{row[0]}</h3>
              <p>
                <strong>Rudderset：</strong>
                {row[1]}
              </p>
              <p>
                <strong>{zh ? '原生设置：' : 'Native Settings: '}</strong>
                {row[2]}
              </p>
            </article>
          ))}
        </div>

        <div className="compare-cards">
          {CARDS[lang].map((card) => (
            <article key={card[0]} className="glass">
              <h3>{card[0]}</h3>
              <p>{card[1]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
