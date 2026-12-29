interface WindowShotProps {
  src: string
  alt: string
  caption?: string
}

export function WindowShot({ src, alt, caption }: WindowShotProps) {
  return (
    <figure className="m-0">
      <div className="window">
        <div className="window-bar">
          <div className="window-title">
            <img src="/brand/Rudderset-Mark-Square.svg" alt="" width={16} height={16} />
            <span>Rudderset</span>
          </div>
          <div className="win-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
        <img src={src} alt={alt} width={1280} height={820} />
      </div>
      {caption ? <figcaption className="caption">{caption}</figcaption> : null}
    </figure>
  )
}
