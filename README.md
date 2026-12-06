# personal-blog

Blog de Mariano Crosetti — futuro reemplazo de Medium en `blog.marianocrosetti.com`.

Construido con [Astro](https://astro.build) (template oficial de blog). Los 10 posts fueron migrados desde Medium (`mcrosetti.medium.com`), conservando:

- Los slugs originales de Medium (`/blog/<slug-de-medium>/`), para poder redirigir los links viejos.
- Las imágenes (descargadas del CDN de Medium a `public/images/<slug>/`).
- Los pies de foto (`<figure>/<figcaption>` en el markdown).
- El código embebido como gists (`gist.github.com/mariano22/...`), inlineado como bloques de código.
- Tags y fechas de publicación/actualización originales.

## Miniatura en el listado

Por defecto, la home muestra como miniatura la primera imagen del post. Para elegir otra, agregá `thumbnail` al frontmatter con la ruta de la imagen:

```yaml
thumbnail: "/images/<slug>/04.png"
```

La miniatura puede ser una imagen que no aparece en el post (por ejemplo, un recorte): guardala en `public/thumbnails/<slug>.png` y usá `thumbnail: "/thumbnails/<slug>.png"`.

## Soporte LaTeX

`remark-math` + `rehype-katex` están configurados: escribí `$inline$` o `$$bloque$$` en cualquier `.md` y se renderiza con KaTeX en build time.

## Comandos

- `npm run dev` — dev server
- `npm run build` — build a `dist/`
- `npm run preview` — servir el build

## Deploy

Cada push a `main` deploya a GitHub Pages vía `.github/workflows/deploy.yml` (withastro/action, Node 22).

- Repo: https://github.com/marianocrosetti/personal-blog
- Dominio custom en Pages: `new.blog.marianocrosetti.com` (CNAME en Hostinger → `marianocrosetti.github.io`). `blog.marianocrosetti.com` sigue apuntando a Medium hasta que se haga el switch: ahí cambiar `site` en `astro.config.mjs`, el dominio en Settings → Pages, y el DNS de `blog`.

## Herramientas de migración

Los scripts que hicieron la migración (RSS → markdown, resolución de gists vía Wayback/proxy, descarga de imágenes) vivieron en el scratchpad de la sesión de Claude; el proceso está documentado en el historial de la conversación (2026-08-22).
