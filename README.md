# Portfólio — Arquitetura em carmim

React + JavaScript (Vite), bilíngue PT/EN, tema escuro.

## Rodar

Precisa do Node.js 22 ou mais recente.

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera o site em dist/
npm run preview   # confere o resultado do build
```

## Colocar seus dados

1. **Textos, nome, contatos e projetos:** `src/content.js`. O símbolo AC fica em `src/monogram.js`.
2. **Foto:** `site.portrait` em `src/content.js` escolhe entre `editorial-color` (cor com fundo transparente), `editorial` (P&B transparente) e `retrato` (cor opaco); as três versões ficam em `public/foto/`. `editorial-color-*.webp` combina a cor de `retrato-*` com o recorte alfa de `editorial-*`. Para gerar outro retrato, rode `npm run foto -- minha-foto.jpg` (corta em 4:5 e gera AVIF, WebP e JPG) e mantenha `hasPhoto: true`.
3. **Capturas dos projetos:** coloque em `public/projetos/` e informe o caminho em `image`.
4. **Currículo:** coloque os PDFs em `public/` e informe em `cv`.

O build avisa enquanto houver dados provisórios.

## Publicar

Envie a pasta `dist/` para uma hospedagem estática (Netlify, Vercel, Cloudflare Pages).
Comando de build: `npm run build`. Pasta de saída: `dist`. Ajuste `site.url` antes, pois o SEO usa esse endereço.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `src/App.jsx` | Roteamento e layout base |
| `src/components/` | Páginas, navegação, projetos e componentes utilitários |
| `src/content.js` | Dados e textos PT/EN |
| `src/routes.js` | Endereços PT/EN e títulos |
| `src/monogram.js` | Monograma AC e favicon |
| `src/tech.js` | Ícones das tecnologias |
| `src/styles.css` | Cores, tipografia e layout |
| `scripts/prerender.js` | HTML por página, SEO, sitemap |

## Antes de publicar

- Testar no seu celular e só com o teclado.
- Rodar o Lighthouse no endereço final.
- Testar o monograma na aba do navegador.
