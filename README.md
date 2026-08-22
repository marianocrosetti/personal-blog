# personal-blog

Blog de Mariano Crosetti — futuro reemplazo de Medium en `blog.marianocrosetti.com`.

Construido con [Astro](https://astro.build) (template oficial de blog). Los 10 posts fueron migrados desde Medium (`mcrosetti.medium.com`), conservando:

- Los slugs originales de Medium (`/blog/<slug-de-medium>/`), para poder redirigir los links viejos.
- Las imágenes (descargadas del CDN de Medium a `public/images/<slug>/`).
- Los pies de foto (`<figure>/<figcaption>` en el markdown).
- El código embebido como gists (`gist.github.com/mariano22/...`), inlineado como bloques de código.
- Tags y fechas de publicación/actualización originales.

## Soporte LaTeX

`remark-math` + `rehype-katex` están configurados: escribí `$inline$` o `$$bloque$$` en cualquier `.md` y se renderiza con KaTeX en build time.

## Comandos

- `npm run dev` — dev server
- `npm run build` — build a `dist/`
- `npm run preview` — servir el build

## Deploy (pendiente)

Plan: GitHub Pages + GitHub Action de Astro, con CNAME `blog.marianocrosetti.com` cuando se apague Medium.

## Herramientas de migración

Los scripts que hicieron la migración (RSS → markdown, resolución de gists vía Wayback/proxy, descarga de imágenes) vivieron en el scratchpad de la sesión de Claude; el proceso está documentado en el historial de la conversación (2026-08-22).
