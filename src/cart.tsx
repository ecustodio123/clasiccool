import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react'
import { image, type Product } from './catalog'

export type Extra = { name: string; photo: string; kind: string; topic: string; custom?: boolean }
export type Item = Product | Extra
type Line = { label: string; photo: string; quantity: number }
export type AddItem = (item: Omit<Line, 'quantity'>) => void

const models: Record<string, string[]> = {
  '09-ferrari-250-gto-monza-sp1': ['Ferrari 250 GTO', 'Ferrari Monza SP1'],
  '10-porsche-356-speedster-911-competition': ['Porsche 356 Speedster', 'Porsche 911 Competition'],
  '11-mustang-shelby-gt350h-gt500': ['Mustang Shelby GT 350H', 'Mustang Shelby GT 500'],
  '16-auburn-auto-union': ['Auburn Speedster 851', 'Auto Union Typ C 1936'],
  '14-porsche-singer': ['Porsche Singer DLS Turbo', 'Porsche Singer Octagon Commission'],
}

export function AddForm({ item, add }: { item: Item; add: AddItem }) {
  const polo = 'lines' in item
  const options: [string, string[]][] = []
  if (polo || item.custom) options.push(['Talla', ['S', 'M', 'L', 'XL']])
  if (polo) options.push(['Color', item.color.split(' / ')])
  else if (item.custom) options.push(['Corte', ['Regular Fit', 'Boxy Fit', 'Oversize']])
  else if (models[item.photo]) options.push(['Modelo', models[item.photo]])

  return <form className="add-form" onSubmit={event => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('Modelo') || item.name
    const type = polo ? 'Polo' : item.kind.replace(/^Tazas /, 'Taza ')
    const label = [type, name, data.get('Color'), data.get('Corte'), data.has('Talla') && 'Talla ' + data.get('Talla'),
      polo && item.status].filter(Boolean).join(' · ')
    add({ label, photo: item.photo || 'sin-foto' })
  }}>
    {options.map(([title, values]) => values.length > 1 && <label key={title}>{title}
      <select name={title} required defaultValue="">
        <option value="" disabled>Elegir</option>
        {values.map(value => <option key={value}>{value}</option>)}
      </select>
    </label>)}
    {polo && !item.color.includes(' / ') && <input type="hidden" name="Color" value={item.color} />}
    <button className="button button-primary"><ShoppingCart size={18} /> Añadir al carrito</button>
  </form>
}

const key = 'classicool.cart.v1'
function readCart(): Line[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(saved) ? saved.filter(row => typeof row?.label === 'string' &&
      typeof row.photo === 'string' && /^[a-z0-9-]+$/.test(row.photo) &&
      Number.isSafeInteger(row.quantity) && row.quantity > 0) : []
  } catch { return [] }
}

export function useCart() {
  const [lines, setLines] = useState<Line[]>([])
  const [ready, setReady] = useState(false)
  useEffect(() => { setLines(readCart()); setReady(true) }, [])
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(key, JSON.stringify(lines)) } catch { /* Solo en memoria */ }
  }, [lines, ready])

  const add: AddItem = item => {
    setLines(current => current.some(row => row.label === item.label)
      ? current.map(row => row.label === item.label ? { ...row, quantity: row.quantity + 1 } : row)
      : [...current, { ...item, quantity: 1 }])
    setOpen(true)
  }
  function update(label: string, quantity: number) {
    setLines(current => quantity === 0 ? current.filter(row => row.label !== label)
      : current.map(row => row.label === label ? { ...row, quantity } : row))
  }
  return { lines, open, setOpen, add, update }
}

export function Cart({ lines, open, setOpen, update }: ReturnType<typeof useCart>) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])
  const count = lines.reduce((sum, row) => sum + row.quantity, 0)
  const message = ['Hola, Classicool Garage. Quisiera hacer este pedido:', '',
    ...lines.map(row => `• ${row.quantity} × ${row.label}`), '',
    `Total de unidades: ${count}`, '¿Me confirman disponibilidad y precio total? Gracias.'].join('\n')
  return <>
    <button className="cart-toggle" aria-label={`Abrir carrito, ${count} unidades`} onClick={() => setOpen(true)}>
      <ShoppingCart size={21} /><span aria-live="polite">{count}</span>
    </button>
    <dialog className="cart" ref={ref} aria-labelledby="cart-title" onClose={() => setOpen(false)}
      onClick={event => { if (event.target === event.currentTarget) setOpen(false) }}>
      <div className="cart-body">
        <header><h2 id="cart-title">Tu carrito</h2>
          <button className="icon-button" aria-label="Cerrar carrito" onClick={() => setOpen(false)}><X /></button>
        </header>
        {count === 0 ? <div className="cart-empty">
          <p>Tu carrito está vacío.</p>
          <a className="button button-primary" href="/#coleccion" onClick={() => setOpen(false)}>Ver colecciones</a>
        </div> : <>
          <ul>{lines.map(({ label, photo, quantity }) => <li key={label}>
            <img src={image(photo)} alt="" />
            <div><strong>{label}</strong>
              <div className="quantity">
                <button disabled={quantity === 1} aria-label={'Restar una unidad de ' + label} onClick={() => update(label, quantity - 1)}><Minus size={16} /></button>
                <output>{quantity}</output>
                <button aria-label={'Sumar una unidad de ' + label} onClick={() => update(label, quantity + 1)}><Plus size={16} /></button>
                <button aria-label={'Quitar ' + label} onClick={() => update(label, 0)}><Trash2 size={17} /></button>
              </div>
            </div>
          </li>)}</ul>
          <footer>
            <strong>Total de unidades <span>{count}</span></strong>
            <p>Envía la lista en WhatsApp para confirmar precios y disponibilidad.</p>
            <a className="button button-primary" href={`https://wa.me/51998269837?text=${encodeURIComponent(message)}`}>Confirmar por WhatsApp <ArrowUpRight size={18} /></a>
            <button onClick={() => setOpen(false)}>Seguir comprando</button>
          </footer>
        </>}
      </div>
    </dialog>
  </>
}
