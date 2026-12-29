import type { Lang } from '../prefs'

export function Legal({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  return (
    <section className="section pt-0">
      <div className="wrap legal-grid">
        <article id="privacy" className="glass">
          <h2>{zh ? '隐私说明' : 'Privacy'}</h2>
          <p>
            {zh
              ? '本官网是静态产品介绍页。主题、语言和强调色只保存在你的浏览器本地。下载与版本信息来自公开的 GitHub Releases 接口。官网本身不要求注册账号，也不收集设置内容。'
              : 'This site is a static product page. Theme, language, and accent stay in your browser. Version details come from the public GitHub Releases API. The site does not require an account and does not collect settings data.'}
          </p>
        </article>
        <article id="security" className="glass">
          <h2>{zh ? '安全声明' : 'Security'}</h2>
          <p>
            {zh
              ? 'Rudderset 不会删除、覆盖或修改受保护的 SystemSettings.exe。Win+I 接管使用可逆钩子，退出后卸载。写入前会确认，失败可回滚。安装包目前没有代码签名，下载后请核对 SHA-256。'
              : 'Rudderset never deletes, overwrites, or modifies the protected SystemSettings.exe. Win+I takeover uses a reversible hook that unloads on exit. Writes are confirmed and can roll back. The installer is currently unsigned, so verify the SHA-256 after download.'}
          </p>
        </article>
      </div>
    </section>
  )
}
