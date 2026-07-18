type LogoProps = {
  inverse?: boolean
}

export function Logo({ inverse = false }: LogoProps) {
  return (
    <a className={`logo ${inverse ? 'logo--inverse' : ''}`} href="#top" aria-label="NEXTFORM — на главную">
      <span className="logo-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>NEXTFORM</span>
    </a>
  )
}
