# Classicool Garage

Demo comercial estática en español para la primera edición de Classicool. El catálogo y las líneas editoriales se editan en `src/catalog.ts`. El formulario prepara un borrador local que se puede copiar o descargar.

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

- `public/images/logo-*.webp` contiene las cuatro variantes originales de **CLSSCOOL 19Oct.pdf**. Se preservó el arte del logotipo y se excluyeron los fondos de página. La franja y los controles usan el amarillo muestreado de la versión a color.
- Los ocho mockups provienen de **DFINALES.pdf**. Cada imagen conserva la composición de la prenda y su estampado. Se recortaron las anotaciones y cantidades de producción. Los cuellos e indicios de etiquetas originales se mantuvieron como parte de las referencias. Antes de publicar la tienda definitiva, reemplaza estos mockups por fotografías de las prendas Classicool, especialmente cuando se distingan etiquetas ajenas.
- `hero-*.webp` se generó con ImageGen a partir de una escena editorial panorámica de un fastback negro en un garaje privado, con luz cálida de tarde y espacio para el titular.
- `universo-*.webp` se generó con ImageGen a partir de una toma de detalle de un cupé clásico color crema, su guardabarros y rueda, con luz de tarde en un garaje de colección.
- El brief recibido termina al inicio de las preferencias del hero. El copy restante, las líneas del catálogo y el flujo de consultas se definieron para la demo. Para publicar una versión comercial, confirma esas denominaciones y el canal de contacto de la marca.
