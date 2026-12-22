// Uso: npm run foto -- caminho/da/foto.jpg
import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'

const source = process.argv[2]
if (!source) {
  console.error('Informe a foto: npm run foto -- caminho/da/foto.jpg')
  process.exit(1)
}
await mkdir('public/foto', { recursive: true })

for (const width of [480, 800, 1200]) {
  const base = sharp(source).rotate().resize(width, Math.round(width * 1.25), { fit: 'cover', position: 'attention' })
  for (const [ext, options] of [['avif', { quality: 55 }], ['webp', { quality: 75 }], ['jpg', { quality: 80, mozjpeg: true }]]) {
    const file = `public/foto/retrato-${width}.${ext}`
    await base.clone().toFormat(ext === 'jpg' ? 'jpeg' : ext, options).toFile(file)
    console.log(file, `${Math.round((await stat(file)).size / 1024)} KB`)
  }
}
console.log('\nPronto. Agora mude hasPhoto para true em src/content.js.')
