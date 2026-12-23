// Ícones temáticos dos projetos, no mesmo traço geométrico do monograma (24 x 24).
const icons = {
  // Voz, call e chat em tempo real (Voxly)
  voice: {
    paths: [
      'M4 13v-1a8 8 0 0 1 16 0v1',
      'M4 13h3v6H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z',
      'M20 13h-3v6h3a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1Z',
      'M17 19c0 2-1.5 3-4 3h-1',
    ],
    circles: [],
  },
  // Agenda e sessões terapêuticas
  calendar: {
    paths: [
      'M3 6h18v15H3V6Z',
      'M3 10h18',
      'M8 3v4M16 3v4',
      'M9 15l2 2 4-4',
    ],
    circles: [],
  },
  // Automação de atendimento com fluxos e nós (n8n)
  workflow: {
    paths: [
      'M3 5h18v11H10l-5 4v-4H3V5Z',
      'M13 7l-3 4h3l-1 4 3-4h-3l1-4Z',
    ],
    circles: [],
  },
  // Mascote de desktop interativo (Electron)
  robot: {
    paths: [
      'M12 2v3',
      'M10 2h4',
      'M5 7h14v11H5Z',
      'M2 10h3v4H2Z',
      'M19 10h3v4h-3Z',
      'M9 16h6',
    ],
    circles: [
      [9, 12, 1],
      [15, 12, 1],
    ],
  },
}

const fallback = { paths: ['M4 4h16v16H4V4Z', 'M4 4l16 16'], circles: [] }

export function projectIcon(name) {
  return icons[name] ?? fallback
}
