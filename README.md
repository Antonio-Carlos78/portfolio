# Portfólio — Antonio Carlos

React + JavaScript (Vite), bilíngue PT/EN, tema escuro em carmim.

## Rodar

Precisa do Node.js 22 ou mais recente.

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera o site em dist/
npm run preview   # confere o resultado do build
```

## Colocar seus dados

1. **Textos, nome e contatos:** `src/content.js` (`site` e `text`).
2. **Projetos:** `projects` em `src/content.js`, com `image` apontando para um arquivo em `public/media/`.
3. **Vídeo, imagens, textura e fonte:** `public/media/`. A fonte Funnel e sua licença ficam em `public/media/fonts/`.

O build avisa enquanto houver dados provisórios.

## Publicar

Envie a pasta `dist/` para uma hospedagem estática (Netlify, Vercel, Cloudflare Pages).
Comando de build: `npm run build`. Pasta de saída: `dist`. Ajuste `site.url` antes, pois o SEO usa esse endereço.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `src/App.jsx` | Rotas, foco/scroll e animações de entrada |
| `src/components/Header.jsx` | Cabeçalho, menu e troca de idioma |
| `src/components/Home.jsx` | Hero, projetos, sobre e contato |
| `src/components/Project.jsx` | Estudo de caso |
| `src/components/ProjectElements.jsx` | Imagens e etiquetas compartilhadas dos projetos |
| `src/components/NotFound.jsx` | Página 404 |
| `src/content.js` | Dados e textos PT/EN |
| `src/routes.js` | Endereços PT/EN e metadados |
| `src/monogram.js` | Monograma AC e favicon |
| `src/styles.css` | Estilos e tipografia |
| `scripts/prerender.js` | HTML por página, SEO, sitemap |

## Antes de publicar

- Testar no seu celular e só com o teclado.
- Rodar o Lighthouse no endereço final.
- Conferir o favicon na aba do navegador.
