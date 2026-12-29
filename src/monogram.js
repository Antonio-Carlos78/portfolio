// Monograma AC compartilhado entre o cabeçalho, o rodapé e o favicon.
export const mark = 'M0 25 19 1H47L52 7H29L39 19H55L60 25H36L21 8 12 19H20L25 25Z'

export function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 68"><rect width="68" height="68" rx="12" fill="#67001c"/><path transform="translate(4 21)" fill="#fff5e6" d="${mark}"/></svg>`
}
