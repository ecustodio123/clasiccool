import { StrictMode, useEffect, useRef, useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, CarFront, ChevronDown, Copy, Download, Flag, Menu, Shirt, X } from 'lucide-react'
import '@fontsource-variable/oswald'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-700.css'
import { filters, image, products, questions, type Product } from './catalog'
import './styles.css'

const nav = [
  ['Inicio', 'inicio'],
  ['Colección', 'coleccion'],
  ['Nuestra esencia', 'esencia'],
  ['Archivo', 'archivo'],
  ['A pedido', 'a-pedido'],
] as const

function Logo({ reverse = false }: { reverse?: boolean }) {
  const name = reverse ? 'logo-reverse' : 'logo-color'
  return <img className="brand-logo" src={image(`${name}-240`)} width="210" height="240" alt="Classicool Garage Collectibles" />
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(window.location.hash.slice(1) || 'inicio')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || 'inicio')
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <div className="announcement" id="inicio" role="region" aria-label="Mensaje de marca">SOLO COLECCIONABLES <span aria-hidden="true">·</span> CULTURA AUTOMOVILÍSTICA CLÁSICA</div>
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="wrap header-inner">
        <a className="brand-link" href="#inicio" onClick={() => setMenuOpen(false)}><Logo reverse /></a>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} id="main-nav" aria-label="Navegación principal">
          {nav.map(([label, id]) => <a href={`#${id}`} key={id} aria-current={(active === id || (active === 'catalogo' && id === 'coleccion')) ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="button button-outline header-cta" href="#catalogo" onClick={() => setMenuOpen(false)}><span>Explorar <span className="header-cta-extra">colección</span></span><ArrowUpRight size={17} aria-hidden="true" /></a>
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
      <picture className="hero-media absolute inset-0">
        <source media="(max-width: 640px)" srcSet={image('hero-750')} />
        <img src={image('hero-1942')} srcSet={`${image('hero-1280')} 1280w, ${image('hero-1942')} 1942w`} sizes="100vw" fetchPriority="high" width="1942" height="809" alt="Fastback negro clásico en un garaje de colección iluminado por el sol de la tarde" />
      </picture>
      <div className="wrap hero-inner">
        <div className="hero-copy grid justify-items-start">
          <h1 id="hero-title">SOLO<br />COLECCIONABLES.</h1>
          <p>La pasión por los autos clásicos, hecha para vestir.</p>
          <a className="button button-primary" href="#catalogo">Explorar colección <ArrowRight size={20} aria-hidden="true" /></a>
        </div>
        <p className="hero-caption">Classicool Garage <span aria-hidden="true" /> Lima, Perú</p>
      </div>
    </section>
    <div className="values">
      <ul className="wrap values-list">
        <li><CarFront size={21} aria-hidden="true" /> Cultura automovilística</li>
        <li><Shirt size={21} aria-hidden="true" /> Prendas de colección</li>
        <li><Flag size={20} aria-hidden="true" /> Marca independiente peruana</li>
      </ul>
    </div>
  </>
}

function ProductImage({ product, full = false }: { product: Product; full?: boolean }) {
  const label = `Mockup del polo ${product.name} en color ${product.color.toLowerCase()}`
  return <img
    src={image(full ? product.id : `${product.id}-420`)}
    srcSet={full ? undefined : `${image(`${product.id}-420`)} ${product.previewWidth}w, ${image(product.id)} ${product.fullWidth}w`}
    sizes={full ? undefined : '(max-width: 730px) 50vw, 25vw'}
    width={product.previewWidth} height={product.previewHeight} alt={label} loading={full ? 'eager' : 'lazy'} decoding="async"
  />
}

function Collection({ onSelect }: { onSelect: (product: Product) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos')
  const shown = products.filter((product) => filter === 'Todos' || product.line === filter)
  return <section className="collection wrap section-pad" id="coleccion" aria-labelledby="collection-title">
    <div className="section-head">
      <div>
        <h2 id="collection-title">La colección inicial</h2>
      </div>
      <p>Ocho diseños inspirados en autos, carreteras y leyendas que hicieron historia.</p>
    </div>
    <div id="catalogo" className="catalog" aria-label="Catálogo de diseños">
      <div className="catalog-tools">
        <div className="filters" role="group" aria-label="Filtrar por línea">
          {filters.map((item) => <button type="button" key={item} className="filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <p role="status">{shown.length} diseños</p>
      </div>
      <ul className="product-grid">
        {shown.map((product) => <li key={product.id} className="product-tile">
          <div className="product-media"><ProductImage product={product} /></div>
          <div className="product-info">
            <div><strong>{product.name}</strong><small>{product.color}</small></div>
            <button type="button" className="product icon-button" onClick={() => onSelect(product)} aria-label={`Ver ficha de ${product.name}`}><ArrowUpRight size={20} aria-hidden="true" /></button>
          </div>
        </li>)}
      </ul>
      <p className="catalog-note">Mockups de producción. El acabado de la prenda final puede variar.</p>
    </div>
  </section>
}

function ProductDetail({ product, onClose, onInquiry }: { product: Product; onClose: () => void; onInquiry: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
    closeButton.current?.focus()
  }, [])

  return <dialog ref={dialog} className="product-dialog" aria-labelledby="product-title" onClose={onClose} onClick={(event) => {
    if (event.target === event.currentTarget) dialog.current?.close()
  }}>
    <article className="detail">
      <button type="button" ref={closeButton} className="icon-button detail-close" aria-label="Cerrar ficha" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
      <div className="detail-image"><ProductImage product={product} full /></div>
      <div className="detail-copy">
        <p className="edition-label">{product.line}</p>
        <h2 id="product-title">{product.name}</h2>
        <p>{product.description}</p>
        <dl>
          <div><dt>Color</dt><dd>{product.color}</dd></div>
          <div><dt>Estampado</dt><dd>DTG</dd></div>
          <div><dt>Colección</dt><dd>Primera edición</dd></div>
        </dl>
        <a className="button button-primary" href="#contacto" onClick={onInquiry}>Consultar por este diseño <ArrowRight size={19} aria-hidden="true" /></a>
        <small>Imagen de referencia de producción.</small>
      </div>
    </article>
  </dialog>
}

function Editorial({ onCustom }: { onCustom: () => void }) {
  return <>
    <section id="esencia" className="philosophy section-pad" aria-labelledby="philosophy-title">
      <div className="wrap philosophy-inner">
        <h2 id="philosophy-title">Lo que vale la pena<br />conservar.</h2>
        <div>
          <p>Hay autos que uno reconoce por el sonido. Otros, por una línea del capó que lleva años en la memoria.</p>
          <p>En Classicool convertimos esos recuerdos en prendas de colección.</p>
        </div>
      </div>
    </section>
    <section className="universe" id="universo" aria-labelledby="universe-title">
      <div className="wrap universe-inner">
        <figure>
          <img src={image('universo-1200')} srcSet={`${image('universo-640')} 640w, ${image('universo-1200')} 1200w`} sizes="(max-width: 820px) 100vw, 58vw" width="1200" height="800" alt="Guardabarros color crema y rueda clásica, en un garaje iluminado por la tarde" loading="lazy" decoding="async" />
        </figure>
        <div className="universe-copy">
          <h2 id="universe-title">Universo Classicool</h2>
          <p>Garajes de colección, carreteras abiertas y la paciencia de devolverle vida a un clásico. Ese es el mundo que inspira cada estampado.</p>
        </div>
      </div>
    </section>
    <section className="archive section-pad wrap" id="archivo" aria-labelledby="archive-title">
      <div className="section-head">
        <h2 id="archive-title">Archivo de colecciones</h2>
        <p>Un lugar para volver a los diseños de cada edición.</p>
      </div>
      <a className="archive-item" href="#catalogo">
        <span className="archive-number" aria-hidden="true">01</span>
        <span><strong>Colección inicial</strong><small>Primera edición</small></span>
        <span className="archive-link">Ver diseños <ArrowUpRight aria-hidden="true" /></span>
      </a>
    </section>
    <section className="custom" id="a-pedido" aria-labelledby="custom-title">
      <div className="wrap custom-inner">
        <div>
          <h2 id="custom-title">Tu clásico, en una prenda</h2>
          <p>Ese modelo que restauraste, el que hubo en casa o el que sigues buscando. Cuéntanos su historia para explorar un diseño a pedido.</p>
        </div>
        <a className="button button-primary" href="#contacto" onClick={onCustom}>Consultar diseño a pedido <ArrowRight size={20} aria-hidden="true" /></a>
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
        <h2 id="contact-title">Contacto</h2>
        <p>Prepara y guarda tu consulta. Podrás compartirla cuando se habilite el canal de contacto.</p>
      </div>
      <div>
        <form className="contact-form" onSubmit={prepare}>
          <label htmlFor="topic">Motivo de consulta</label>
          <select id="topic" value={topic} onChange={(event) => { onTopic(event.target.value); setPrepared(null) }}>
            <option value="general">Consulta general</option>
            <option value="un diseño a pedido">Diseño a pedido</option>
            <optgroup label="Primera edición">
              {products.map((product) => <option value={`el diseño ${product.name}`} key={product.id}>{product.name}</option>)}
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
        <a href="#preguntas">Preguntas frecuentes</a>
        <a href="#contacto">Contacto</a>
        <a className="back-top" href="#inicio">Volver al inicio <ArrowDown size={17} aria-hidden="true" /></a>
      </div>
      <div className="footer-base"><span>Classicool Garage / Lima, Perú</span><span>Imágenes editoriales generadas para la demo</span></div>
    </div>
  </footer>
}

function App() {
  const [product, setProduct] = useState<Product | null>(null)
  const [topic, setTopic] = useState('general')
  return <>
    <Header />
    <main id="contenido">
      <Hero />
      <Collection onSelect={setProduct} />
      <Editorial onCustom={() => setTopic('un diseño a pedido')} />
      <Contact topic={topic} onTopic={setTopic} />
    </main>
    <Footer />
    {product && <ProductDetail product={product} onClose={() => setProduct(null)} onInquiry={() => {
      setTopic(`el diseño ${product.name}`)
      setProduct(null)
    }} />}
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
