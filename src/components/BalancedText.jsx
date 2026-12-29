// O último par pode voltar a quebrar se for mais largo que a coluna.
export function BalancedText({ children }) {
  if (typeof children !== 'string') return children
  const lastSpace = children.lastIndexOf(' ')
  const start = children.lastIndexOf(' ', lastSpace - 1) + 1
  return <>{children.slice(0, start)}<span className="last-pair">{children.slice(start)}</span></>
}
