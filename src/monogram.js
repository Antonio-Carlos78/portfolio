// Alfabeto geométrico em uma caixa de 7 x 14, no mesmo traço do design.
const letters = {
  A: 'M0 14V0H7V14M0 7H7', B: 'M0 0H5L7 2V5L5 7H0M5 7L7 9V12L5 14H0V0', C: 'M7 0H0V14H7',
  D: 'M0 0H4L7 3V11L4 14H0V0Z', E: 'M7 0H0V14H7M0 7H5', F: 'M7 0H0V14M0 7H5', G: 'M7 0H0V14H7V7H4',
  H: 'M0 0V14M7 0V14M0 7H7', I: 'M0 0H7M3.5 0V14M0 14H7', J: 'M7 0V14H0V10', K: 'M0 0V14M7 0L0 7L7 14',
  L: 'M0 0V14H7', M: 'M0 14V0L3.5 7L7 0V14', N: 'M0 14V0L7 14V0', O: 'M0 0H7V14H0Z', P: 'M0 14V0H7V7H0',
  Q: 'M0 0H7V14H0ZM4 10L7 14', R: 'M0 14V0H7V7H0M3 7L7 14', S: 'M7 0H0V7H7V14H0', T: 'M0 0H7M3.5 0V14',
  U: 'M0 0V14H7V0', V: 'M0 0L3.5 14L7 0', W: 'M0 0L1.5 14L3.5 6L5.5 14L7 0', X: 'M0 0L7 14M7 0L0 14',
  Y: 'M0 0L3.5 7L7 0M3.5 7V14', Z: 'M0 0H7L0 14H7',
}

export function letterPaths(initials) {
  const clean = initials.normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '')
  return [letters[clean[0]] ?? '', letters[clean[1]] ?? '']
}

export function faviconSvg(initials) {
  const [a, b] = letterPaths(initials)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#9E2233"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="square"><path transform="translate(7 9)" d="${a}"/><path transform="translate(18 9)" d="${b}"/></g></svg>`
}
