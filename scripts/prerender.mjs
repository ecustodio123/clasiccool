import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { paths, render } from '../.prerender/render.js'

const template = await readFile('dist/index.html', 'utf8')
const urls = new Set()
for (const path of paths) {
  const { html, head, url } = render(path)
  if (urls.has(url)) throw new Error('URL duplicada ' + url)
  urls.add(url)
  const document = template.replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  if (!document.includes('<h1') || !document.includes('rel="canonical"')) throw new Error(path)
  const folder = join('dist', path)
  await mkdir(folder, { recursive: true })
  await writeFile(join(folder, 'index.html'), document)
}

const sitemap = Array.from(urls, url => `  <url><loc>${url}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap}
</urlset>
`)
await writeFile('dist/robots.txt', `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', [...urls][0])}
`)
console.log(`Generadas ${urls.size} páginas y sitemap.xml`)
