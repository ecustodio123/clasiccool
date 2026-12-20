export const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}.webp`

const lines = ['American Classic', 'Muscle Cars', 'Pick Ups', 'De película', 'Europeos', 'JDM'] as const
export const filters = ['Todos', ...lines] as const
const [american, muscle, pickups, movie, european, jdm] = lines

export type Product = {
  name: string
  lines: (typeof lines[number])[]
  color: string
  photo?: string
  print?: string
  fabric?: string
  first?: boolean
  status?: 'Consultar stock' | 'Agotado'
}

export const products: Product[] = [
  { name: 'Mustang GT 350H 2', lines: [american], color: 'Negro', print: 'DTG', photo: '350-h' },
  { name: 'Camaro RS/SS 1969', lines: [american], color: 'Plomo escolar', print: 'DTG', photo: 'camaro' },
  { name: 'Charger R/T 1969', lines: [muscle], color: 'Negro', print: 'DTG', photo: 'charger' },
  { name: 'Route 66 F-100', lines: [pickups], color: 'Blanco', photo: 'ruta-66' },
  { name: 'Wild Rust Chevy Apache 1958', lines: [pickups], color: 'Plomo escolar', photo: 'oxido' },
  { name: 'Mustang Bullitt', lines: [movie], color: 'Verde botella', print: 'DTG', photo: 'bullit' },
  { name: 'Bugatti Atlantic', lines: [european], color: 'Blanco', print: 'DTG', photo: 'bugatti' },
  { name: 'Audi Quattro Grupo B', lines: [european], color: 'Blanco', print: 'DTG' },
  { name: 'Mustang GT 350H 1 WLDHND', lines: [american], color: 'Cenizo / Charcol', print: 'Serigrafía', fabric: '30/1 · 180 GSM', first: true, status: 'Consultar stock' },
  { name: 'Cobra Shelby 427 WLDHND', lines: [american, european], color: 'Negro', print: 'Discharge', first: true, status: 'Consultar stock' },
  { name: 'Bel Air 57', lines: [american], color: 'Plomo escolar' },
  { name: 'Logo SuperBird', lines: [muscle], color: 'Negro', print: 'DTG' },
  { name: 'Logo Super Bee', lines: [muscle], color: 'Negro', print: 'DTG' },
  { name: 'Porsche 356 Speedster', lines: [european], color: 'Celeste acero', print: 'Serigrafía', first: true, status: 'Agotado' },
  { name: 'Porsche Singer DLS', lines: [european], color: 'Blanco', print: 'DTG' },
  { name: 'Auto Unión', lines: [european], color: 'Gris humo', print: 'DTF', first: true, status: 'Agotado' },
  { name: 'Datsun 240Z WLDHND', lines: [jdm], color: 'Negro', print: 'Serigrafía', first: true, status: 'Consultar stock' },
]

export const archive = [
  ['BigFoot 4x4x4', '01-bigfoot-4x4x4'],
  ['Audi Quattro Grupo B', '02-audi-quattro-grupo-b'],
  ['Charger R/T 1969', '03-charger-rt-1969-azul'],
  ['Charger Mopar · Negro', '04-charger-mopar-negro'],
  ['Charger Mopar · Rojo', '05-charger-mopar-rojo'],
  ['VW Fusca multicolor', '06-vw-fusca-multicolor'],
  ['VW Käfer 1953 Split Window', '07-vw-kafer-1953-split-window'],
  ['VW Fusca Brasil 78', '08-vw-fusca-brasil-78'],
] as const

export const souvenirs = [
  ['Ferrari 250 GTO y Monza SP1', '09-ferrari-250-gto-monza-sp1', 'Tazas de acero · 11 oz'],
  ['Porsche 356 Speedster y 911 Competition', '10-porsche-356-speedster-911-competition', 'Tazas de acero · 11 oz'],
  ['Mustang Shelby GT 350H y GT 500', '11-mustang-shelby-gt350h-gt500', 'Tazas de acero · 11 oz'],
  ['Dodge Charger R/T 1969', '12-dodge-charger-rt-1969-mopar', 'Taza de acero · 11 oz'],
  ['Land Rover Defender Camel Trophy', '13-land-rover-defender-camel-trophy', 'Taza de acero · 11 oz'],
  ['Porsche Singer', '14-porsche-singer', 'Tazas de cerámica · 11 oz'],
  ['Ferrari SF90 Stradale', '15-ferrari-sf90-stradale', 'Taza de cerámica · 11 oz'],
  ['Shop pavonado', 'sin-foto', ''],
  ['Casacas de jean con logos bordados', 'sin-foto', ''],
  ['Overall de drill', 'sin-foto', ''],
] as const

export const questions = [
  ['¿Cómo elijo mi talla?', 'Extiende un polo que te quede bien y compara sus medidas con la guía Regular Fit. Para Boxy Fit y Oversize, consúltanos por WhatsApp.'],
  ['¿Cómo están estampados los polos?', 'Según el diseño usamos DTG, serigrafía, Discharge o DTF. Los diseños a pedido se imprimen directamente sobre la prenda con DTG.'],
  ['¿Cómo consulto precios y disponibilidad?', 'Elige un diseño e indica tu talla y color en la consulta. Te confirmaremos el precio y la disponibilidad por WhatsApp.'],
  ['¿Puedo pedir un diseño de mi auto?', 'Sí. Cuéntanos la marca, el modelo y el año del vehículo. Puedes adjuntar una foto al abrir el chat de WhatsApp.'],
] as const

// Rutas permanentes independientes del filtro activo.
export function productPath(product: Product) {
  const slug = product.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `/polos/${slug}/`
}

export function productDescription(product: Product) {
  const finish = product.print ? `, estampado ${product.print}` : ''
  const availability = product.status === 'Agotado' ? 'Agotado. Consulta la reposición.' : 'Consulta precio y stock por WhatsApp.'
  return `Polo ${product.name} de Classicool Garage en color ${product.color.toLowerCase()}${finish}. Corte Regular Fit, tallas S a XL. ${availability}`
}
