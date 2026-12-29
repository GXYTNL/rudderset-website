export function Mark({ size = 28 }: { size?: number }) {
  return (
    <img
      className="mark"
      src="/brand/Rudderset-Mark-Square.svg"
      alt=""
      width={size}
      height={size}
    />
  )
}

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <img
      className="brand-logo"
      src={dark ? '/brand/Rudderset-Logo-Horizontal-Dark.svg' : '/brand/Rudderset-Logo-Horizontal.svg'}
      alt="Rudderset"
      width={180}
      height={36}
    />
  )
}
