import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Copy, Download, Menu, X } from 'lucide-react'
import '@fontsource-variable/oswald'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-700.css'
import { archive, souvenirs, filters, image, products, productPath, productDescription, questions, type Product } from './catalog'
import { AddForm, Cart, useCart, type AddItem, type Item } from './cart'
import './styles.css'

const nav = [
  ['Inicio', 'inicio'],
  ['Esencia', 'esencia'],
  ['Colecciones', 'coleccion'],
  ['A pedido', 'a-pedido'],
  ['Souvenirs', 'souvenirs'],
  ['Contacto', 'contacto'],
] as const

function Logo({ reverse = false }: { reverse?: boolean }) {
  const name = reverse ? 'logo-reverse' : 'logo-color'
  return <img className="brand-logo" loading={reverse ? "lazy" : "eager"} src={image(`${name}-240`)} width="240" height="230" alt="Classicool Garage" />
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || 'inicio')
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <div className="announcement" id="inicio" role="region" aria-label="Mensaje de marca">OUTFIT &amp; SOUVENIRS DE CULTURA AUTOMOTRIZ</div>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="wrap header-inner">
        <a className="brand-link" href="#inicio" onClick={() => setMenuOpen(false)}><Logo /></a>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} id="main-nav" aria-label="Navegación principal">
          {nav.map(([label, id]) => <a href={`#${id}`} key={id} aria-current={(active === id || (active === 'catalogo' && id === 'coleccion')) ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <button type="button" ref={toggle} className="icon-button menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  </>
}

function Hero() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media absolute inset-0">
        <img src={image('garaje')} width="1171" height="1171" fetchPriority="high" alt="Auto clásico negro en un garaje con herramientas" />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy grid justify-items-start">
          <h1 id="hero-title">SOLO<br /> COLECCIONABLES.<span className="hero-subtitle">Polos y souvenirs de autos clásicos en Lima, Perú</span></h1>
          <a className="button button-primary" href="#coleccion">Última colección <ArrowRight size={20} aria-hidden="true" /></a>
        </div>
        <p className="hero-caption">Classicool Garage <span aria-hidden="true" /> Lima, Perú</p>
      </div>
    </section>
  </>
}

function ProductImage({ product, full = false }: { product: Product; full?: boolean }) {
  const { photo, name, color } = product
  return <img
    className={photo ? undefined : 'missing'}
    src={image(photo ? photo + (full ? '' : '-420') : 'sin-foto')}
    alt={photo ? `Polo ${name} en color ${color}` : 'Imagen no disponible'}
    loading={full ? 'eager' : 'lazy'}
  />
}

function Collection({ onSelect }: { onSelect: (product: Product) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos')
  const shown = products.filter((product) => filter === 'Todos' || product.lines.includes(filter))
  return <section className="collection wrap section-pad" id="coleccion" aria-labelledby="collection-title">
    <div className="section-head">
      <div>
        <h2 id="collection-title">Colecciones de polos</h2>
      </div>
      <a className="size-link" href="#tallas">Confirma tu talla <ArrowDown size={18} /></a>
    </div>
    <div id="catalogo" className="catalog" aria-label="Catálogo de diseños">
      <div className="catalog-tools">
        <div className="filters" role="group" aria-label="Filtrar por línea">
          {filters.map((item) => <button type="button" key={item} className="filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <p role="status">{shown.length} {shown.length === 1 ? 'diseño' : 'diseños'}</p>
      </div>
      <ul className="product-grid">
        {shown.map((product) => <li key={product.name} className="product-tile">
          <div className="product-media"><ProductImage product={product} /></div>
          <div className="product-info">
            <div><strong><a href={productPath(product)} className="product" onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              onSelect(product)
            }} aria-label={`Ver ficha de ${product.name}`}>{product.name}</a></strong>
              <small>{product.color}</small>{product.status && <b className="stock">{product.status}</b>}</div>
            <span className="icon-button"><ArrowUpRight size={20} aria-hidden="true" /></span>
          </div>
        </li>)}
      </ul>
      <p className="catalog-note">Mockups de producción. El acabado de la prenda final puede variar.</p>
    </div>
  </section>
}

function ProductDetail({ product, onClose, onInquiry, add, standalone = false }: { standalone?: boolean; product: Item; add: AddItem; onClose: () => void; onInquiry: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
    closeButton.current?.focus()
  }, [])

  const detail = <article className="detail">
      {!standalone && <button type="button" ref={closeButton} className="icon-button detail-close" aria-label="Cerrar ficha" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>}
      <div className="detail-image">{'lines' in product ? <ProductImage product={product} full /> :
        <img className={product.photo === 'sin-foto' ? 'missing' : ''} src={image(product.photo)} alt={product.name} />}</div>
      <div className="detail-copy">
        <p className="edition-label">{'lines' in product ? product.lines.join(' / ') : product.kind || 'Souvenirs y otros'}</p>
        {standalone && 'lines' in product ? <>
          <h1 id="product-title">Polo {product.name}</h1>
          <p>{productDescription(product)}</p>
        </> : <h2 id="product-title">{product.name}</h2>}
        {'lines' in product && <>
        {!standalone && <a className="permalink" href={productPath(product)}>Ver página del polo <ArrowUpRight size={16} /></a>}
        {product.first && <p>Colección 1</p>}
        <dl>
          <div><dt>Color</dt><dd>{product.color}</dd></div>
          <div><dt>Corte</dt><dd>Regular Fit</dd></div>
          <div><dt>Tejido</dt><dd>{product.fabric ?? '20/1 · 200 GSM'}</dd></div>
          {product.print && <div><dt>Estampado</dt><dd>{product.print}</dd></div>}
          <div><dt>Tallas</dt><dd>S / M / L / XL</dd></div>
          {product.status && <div><dt>Disponibilidad</dt><dd>{product.status}</dd></div>}
        </dl>
        <a className="size-link" href="#tallas" onClick={onClose}>Confirma tu talla <ArrowDown size={16} /></a>
        </>}
        {(!('status' in product) || product.status !== 'Agotado') && <AddForm item={product} add={add} />}
        <a className="inquiry" href="#contacto" onClick={onInquiry}>{'status' in product && product.status === 'Agotado' ? 'Consultar reposición' : 'Consultar por este diseño'} <ArrowRight size={19} aria-hidden="true" /></a>
      </div>
    </article>
  if (standalone) return detail
  return <dialog ref={dialog} className="product-dialog" aria-labelledby="product-title" onClose={onClose} onClick={(event) => {
    if (event.target === event.currentTarget) dialog.current?.close()
  }}>
    {detail}
  </dialog>
}

function Essence() {
  return <section id="esencia" className="philosophy section-pad">
    <div className="wrap philosophy-inner">
      <div>
        <h2>La esencia</h2>
        <p>En Classicool Garage, en Lima, Perú, rendimos tributo a los vehículos más representativos y a las ediciones limitadas del pasado. Los llevamos a polos, tazas y souvenirs para los verdaderos aficionados.</p>
        <p>Al principio los hicimos para nosotros. Luego, amigos, restauradores y aficionados empezaron a pedírnoslos. Ese fue el inicio.</p>
      </div>
      <div className="spread">
        <img src={image('350-h')} alt="Polo Mustang GT 350H" loading="lazy" />
        <img src={image(souvenirs[2][1])} alt="Tazas de acero Mustang Shelby" loading="lazy" />
        <img src={image(souvenirs[5][1])} alt="Tazas de cerámica Porsche" loading="lazy" />
      </div>
    </div>
  </section>
}

const sizes = [
  ['S', 50, 69, '22,5', 16],
  ['M', 52, 71, 24, 17],
  ['L', 54, 74, 25, 18],
  ['XL', 57, 77, 26, 18],
]

function Sizes() {
  return <section id="tallas" className="sizes">
    <div className="wrap section-pad">
      <img src={image('medidas')} loading="lazy" alt="Mide el ancho en la base, el largo desde el cuello hasta el borde inferior, el hombro desde el cuello hasta la costura y la manga desde esa costura hasta el borde." />
      <div>
        <h2>Confirma tu talla</h2>
        <p>Compara un polo extendido sobre una superficie plana con las medidas de YOUR BRAND.</p>
        <table>
          <caption>Regular Fit · Medidas en centímetros</caption>
          <thead><tr>{['Talla', 'Ancho', 'Largo', 'Manga', 'Hombro'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{sizes.map(([size, ...values]) => <tr key={size}>
            <th scope="row">{size}</th>{values.map((value, index) => <td key={index}>{value}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </div>
  </section>
}

const extras = [...archive.map(([name]) => 'el diseño a pedido ' + name),
  ...souvenirs.map(([name, , kind]) => kind ? kind + ' · ' + name : name)]

function Editorial({ onTopic, onSelect }: { onSelect: (item: Item) => void; onTopic: (topic: string) => void }) {
  return <>
    <section className="custom section-pad" id="a-pedido">
      <div className="wrap">
        <h2>Polos a pedido</h2>
        <div className="steps">
          <div><h3>El diseño</h3><p>Elige uno de nuestros diseños digitales disponibles o pídenos una ilustración del vehículo que quieras.</p></div>
          <div><h3>El polo</h3><p>Regular Fit, Boxy Fit u Oversize de <a href="https://yourbrand.pe">YOUR BRAND</a>. Tallas S, M, L y XL según disponibilidad de color y corte.</p></div>
          <div><h3>El estampado</h3><p>STAMPA2PERU imprime el diseño directamente sobre la prenda con la técnica digital DTG.</p></div>
        </div>
        <a className="button button-primary" href="#contacto" onClick={() => onTopic('un diseño a pedido')}>Pedir un diseño <ArrowRight size={18} /></a>
        <h3 id="archivo">Diseños de colecciones anteriores</h3>
        <div className="product-grid">
          {archive.map(([name, photo], index) => <button key={photo} onClick={() => onSelect({name, photo, kind: 'Polo a pedido', custom: true, topic: extras[index]})}>
            <img loading="lazy" src={image(photo)} alt={`Diseño de ${name} para polo a pedido`} />
            <span>{name}<ArrowUpRight size={18} /></span>
          </button>)}
        </div>
      </div>
    </section>
    <section id="souvenirs" className="wrap section-pad">
      <h2>Tazas y souvenirs</h2>
      <div className="product-grid">
        {souvenirs.map(([name, photo, kind], index) => <button key={name} onClick={() => onSelect({name, photo, kind, topic: extras[archive.length + index]})}>
          <div className="souvenir-photo"><img className={kind ? '' : 'missing'} loading="lazy" src={image(photo)} alt={kind ? `${kind} con diseño de ${name}` : 'Imagen no disponible'} /></div>
          <small>{kind}</small>
          <span>{name}<ArrowUpRight size={18} /></span>
        </button>)}
      </div>
    </section>
    <section className="faq wrap section-pad" id="preguntas" aria-labelledby="faq-title">
      <h2 id="faq-title">Preguntas frecuentes</h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => <details key={question}>
          <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>
  </>
}

function Contact({ topic, onTopic }: { topic: string; onTopic: (topic: string) => void }) {
  const [details, setDetails] = useState('')
  const [prepared, setPrepared] = useState<{ topic: string; message: string } | null>(null)
  const draft = prepared?.topic === topic ? prepared.message : ''
  const [copyStatus, setCopyStatus] = useState('')
  const draftField = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (draft) draftField.current?.focus()
  }, [draft])

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setCopyStatus('')
    setPrepared({ topic, message: `Hola, Classicool Garage. Quisiera hacer una consulta sobre ${topic === 'general' ? 'la colección' : topic}.${details.trim() ? `\n\n${details.trim()}` : ''}\n\nGracias.` })
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopyStatus('Consulta copiada.')
    } catch {
      draftField.current?.focus()
      draftField.current?.select()
      setCopyStatus('Seleccionamos el texto para que puedas copiarlo.')
    }
  }

  function downloadDraft() {
    const url = URL.createObjectURL(new Blob([draft], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'consulta-classicool.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <section className="contact section-pad" id="contacto" aria-labelledby="contact-title">
    <div className="wrap contact-inner">
      <div>
        <h2 id="contact-title">Contáctanos</h2>
        <p>Prepara tu consulta y revisa el mensaje antes de enviarlo por WhatsApp.</p><p><a className="phone" href="https://wa.me/51998269837">+51 998 269 837</a></p>
      </div>
      <div>
        <form className="contact-form" onSubmit={prepare}>
          <label htmlFor="topic">Motivo de consulta</label>
          <select id="topic" value={topic} onChange={(event) => { onTopic(event.target.value); setPrepared(null) }}>
            <option value="general">Consulta general</option>
            <option value="un diseño a pedido">Diseño a pedido</option>
            <optgroup label="Polos">
              {products.map((product) => <option value={`el diseño ${product.name}`} key={product.name}>{product.name}</option>)}
            </optgroup>
            <optgroup label="A pedido y souvenirs">
              {extras.map(value => <option key={value}>{value}</option>)}
            </optgroup>
          </select>
          <label htmlFor="details">Detalles de tu consulta <span>(opcional)</span></label>
          <textarea id="details" value={details} onChange={(event) => { setDetails(event.target.value); setPrepared(null) }} rows={3} maxLength={1000} />
          <button type="submit" className="button button-primary">Preparar consulta <ArrowRight size={19} aria-hidden="true" /></button>
        </form>
        {draft && <div className="draft">
          <label htmlFor="draft">Texto de tu consulta</label>
          <textarea id="draft" ref={draftField} value={draft} readOnly rows={5} />
          <div className="draft-actions">
            <a className="button button-primary" href={`https://wa.me/51998269837?text=${encodeURIComponent(draft)}`} target="_blank" rel="noopener noreferrer">Abrir WhatsApp <ArrowUpRight size={17} /></a>
            <button className="button button-outline" type="button" onClick={copyDraft}><Copy size={17} aria-hidden="true" /> Copiar</button>
            <button className="button button-outline" type="button" onClick={downloadDraft}><Download size={17} aria-hidden="true" /> Descargar</button>
          </div>
          <p role="status">{copyStatus}</p>
        </div>}
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="footer">
    <div className="wrap">
      <div className="footer-main">
        <a className="brand-link" href="#inicio"><Logo reverse /></a>
        <p>Automotive Heritage<br /><strong>Wear Your Passion</strong></p>
        <a href="/#preguntas">Preguntas frecuentes</a>
        <a href="#contacto">Contacto</a>
        <a className="back-top" href="#inicio">Volver al inicio <ArrowDown size={17} aria-hidden="true" /></a>
      </div>
      <div className="footer-base"><span>Classicool Garage / Lima, Perú</span><span>Solo coleccionables</span></div>
    </div>
  </footer>
}

export function App({ page }: { page?: Product }) {
  const [product, setProduct] = useState<Item | null>(null)
  const cart = useCart()
  const [topic, setTopic] = useState(page ? `el diseño ${page.name}` : 'general')
  return <>
    {page ? <>
      <header className="product-header" id="inicio">
        <div className="wrap"><a href="/"><Logo /></a><a href="/#coleccion">Ver todos los polos <ArrowUpRight size={18} /></a></div>
      </header>
      <main id="contenido">
        <div className="wrap product-page">
          <nav aria-label="Ruta de navegación"><a href="/">Inicio</a> / <a href="/#coleccion">Polos</a> / {page.name}</nav>
          <ProductDetail standalone product={page} add={cart.add} onClose={() => {}} onInquiry={() => setTopic(`el diseño ${page.name}`)} />
        </div>
        <Sizes />
        <Contact topic={topic} onTopic={setTopic} />
      </main>
    </> : <>
    <Header />
    <main id="contenido">
      <Hero />
      <Essence />
      <Collection onSelect={setProduct} />
      <Sizes />
      <Editorial onSelect={setProduct} onTopic={setTopic} />
      <Contact topic={topic} onTopic={setTopic} />
    </main>
    </>}
    <Footer />
    <Cart {...cart} />
    {product && <ProductDetail product={product} add={item => { setProduct(null); cart.add(item) }} onClose={() => setProduct(null)} onInquiry={() => {
      setTopic("topic" in product ? product.topic : `el diseño ${product.name}`)
      setProduct(null)
    }} />}
  </>
}
