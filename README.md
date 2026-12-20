# Classicool Garage

Catálogo de Classicool Garage en español. Los productos, diseños anteriores y souvenirs se editan en `src/catalog.ts`. Las consultas se pueden revisar, copiar, descargar o abrir en WhatsApp.

## Ejecutar localmente

```sh
npm ci
npm run dev
```

Genera el sitio de producción con `npm run build`. Para revisar ese mismo resultado localmente, usa `npm run preview`.

## Cloudflare Pages

| Ajuste | Valor |
| --- | --- |
| Directorio raíz | Raíz del proyecto |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| Versión de Node recomendada | 22 |

## Imágenes y contenido

- La portada utiliza `garaje.webp` y el logo a color. La guía de tallas utiliza `medidas.webp` y los datos de `src/main.tsx`, con 52 cm de ancho en M.
- El catálogo sigue WEB TXTS.docx. Siete polos usan los mockups disponibles de DFINALES.pdf. El archivo de Auburn sigue en el proyecto, fuera del catálogo.
- Para añadir la foto de un polo, define su propiedad `photo` y guarda en `public/images` tanto `nombre.webp` como `nombre-420.webp`. Si se omite la propiedad, se muestra `sin-foto.webp`.
- Las imágenes 01 a 08 corresponden a diseños anteriores y las 09 a 15 a tazas. Los originales y las asociaciones provisionales están en `referencias/cliente-2026-12-19/productos`.

## SEO y URLs de producción

`npm run build` genera HTML estático para la portada y cada polo, además de `robots.txt` y `sitemap.xml`. Usa `npm run preview` para revisar este resultado. El servidor de desarrollo solo renderiza en el navegador.

El dominio predeterminado es `https://clasiccool.pages.dev`. Para cambiarlo, configura `VITE_SITE_URL` en Cloudflare Pages con el origen HTTPS definitivo y vuelve a compilar. Mantén las rutas de los polos al cambiar de nombre o añade redirecciones permanentes. Las páginas sin foto usan la imagen del garaje al compartir el enlace.
