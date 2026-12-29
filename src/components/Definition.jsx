export function Definition({ label, accent, children }) {
  if (!children) return null
  return (
    <div>
      <dt className={accent ? 'label accent' : 'label'}>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
