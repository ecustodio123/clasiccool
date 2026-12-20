import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { App } from './App'
import { products, productDescription, productPath, image, type Product } from './catalog'

const brand = 'Classicool Garage'
const language = 'es-PE'
const home = new URL(import.meta.env.VITE_SITE_URL || 'https://clasiccool.pages.dev/').origin + '/'
const absolute = (path: string) => new URL(path, home).href
const photo = (name: string) => absolute(image(name))
const organization = {
  '@type': 'Organization', '@id': home + '#organization', name: brand, url: home,
  logo: photo('logo-color'), telephone: '+51998269837',
  address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressCountry: 'PE' },
}
const website = {
  '@type': 'WebSite', '@id': home + '#website', name: brand, url: home,
  inLanguage: language, publisher: { '@id': organization['@id'] },
}
export const paths = ['/', ...products.map(productPath)]

export function render(path: string) {
  const page = products.find(item => productPath(item) === path)
  const url = absolute(path)
  const title = page ? `Polo ${page.name} | ${brand} Perú` : 'Classicool Garage | Polos y souvenirs de autos clásicos en Perú'
  const description = page ? productDescription(page) :
    'Explora polos de autos clásicos, tazas de acero y cerámica y diseños a pedido en Lima, Perú. Elige tu talla y consulta precios por WhatsApp en Classicool Garage.'
  const cover = page?.photo ? photo(page.photo) : absolute('/images/classicool-garage.jpg')
  const alt = page?.photo ? `Polo ${page.name} en color ${page.color}` : 'Auto clásico negro en un garaje de colección'
  const mainEntity = page ? productData(page) : {
    '@type': 'ItemList', name: 'Colecciones de polos', numberOfItems: products.length,
    itemListElement: products.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, url: absolute(productPath(item)), name: item.name,
    })),
  }
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [organization, website, {
      '@type': page ? 'ItemPage' : 'CollectionPage', url, name: title, description,
      inLanguage: language, isPartOf: { '@id': website['@id'] }, mainEntity,
      breadcrumb: page && {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: home },
          { '@type': 'ListItem', position: 2, name: 'Polos', item: home + '#coleccion' },
          { '@type': 'ListItem', position: 3, name: page.name, item: url },
        ],
      },
    }],
  }
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:type" content={page ? 'product' : 'website'} />
    <meta property="og:site_name" content={brand} />
    <meta property="og:locale" content="es_PE" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={cover} />
    <meta property="og:image:alt" content={alt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={cover} />
    <meta name="twitter:image:alt" content={alt} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
  </>)
  return { head, html: renderToString(<App page={page} />), url }
}

function productData(item: Product) {
  return {
    '@type': 'Product', name: 'Polo ' + item.name, url: absolute(productPath(item)),
    description: productDescription(item), category: item.lines, color: item.color,
    image: item.photo ? photo(item.photo) : undefined,
    brand: { '@type': 'Brand', name: brand },
    size: ['S', 'M', 'L', 'XL'],
  }
}
