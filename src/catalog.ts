export const products = [
  { id: '350-h', previewWidth: 420, previewHeight: 488, fullWidth: 980, name: '350 H', color: 'Negro', line: 'Íconos americanos', description: 'Un fastback con franjas doradas y una composición que recuerda los anuncios de la era del muscle car.' },
  { id: 'charger', previewWidth: 420, previewHeight: 485, fullWidth: 980, name: 'Charger', color: 'Negro', line: 'Íconos americanos', description: 'El perfil inconfundible del Charger, enmarcado por los colores de la bandera estadounidense.' },
  { id: 'camaro', previewWidth: 410, previewHeight: 490, fullWidth: 953, name: 'Camaro', color: 'Plomo escolar', line: 'Íconos americanos', description: 'El Camaro en trazo amarillo, con el aire de una ilustración de época sobre una base gris.' },
  { id: 'oxido', previewWidth: 411, previewHeight: 490, fullWidth: 956, name: 'Óxido', color: 'Plomo escolar', line: 'Rutas y leyendas', description: 'Tipografía cobriza, una camioneta clásica y el carácter de la pátina ganada con los años.' },
  { id: 'ruta-66', previewWidth: 419, previewHeight: 490, fullWidth: 974, name: 'Ruta 66', color: 'Blanco', line: 'Rutas y leyendas', description: 'La señal amarilla y una camioneta azul evocan los viajes por la carretera más emblemática de Estados Unidos.' },
  { id: 'bugatti', previewWidth: 419, previewHeight: 490, fullWidth: 974, name: 'Bugatti', color: 'Blanco', line: 'Rutas y leyendas', description: 'Una ilustración en azul sobre blanco recupera las líneas y las ruedas al descubierto de los Bugatti de época.' },
  { id: 'bullit', previewWidth: 416, previewHeight: 490, fullWidth: 967, name: 'Bullit', color: 'Verde', line: 'Íconos americanos', description: 'Un fastback de cine y un estampado tonal sobre verde oscuro. Un guiño discreto a la cultura del motor en la gran pantalla.' },
  { id: 'auburn', previewWidth: 416, previewHeight: 490, fullWidth: 969, name: 'Auburn', color: 'Azul acero', line: 'Rutas y leyendas', description: 'Un automóvil Auburn en un emblema ovalado, con la composición de una insignia de club sobre azul acero.' },
] as const

export type Product = (typeof products)[number]
export const filters = ['Todos', 'Íconos americanos', 'Rutas y leyendas'] as const

export const questions = [
  ['¿Qué significa «Solo coleccionables»?', 'Cada diseño parte de una referencia a la cultura automovilística clásica. Classicool los agrupa en ediciones que se incorporan progresivamente al catálogo.'],
  ['¿Cómo están estampados los polos?', 'La primera producción utiliza DTG, una técnica de impresión directa sobre la prenda.'],
  ['¿Qué muestran las imágenes del catálogo?', 'Son mockups de producción. Sirven como referencia del diseño del estampado y del color de la prenda.'],
  ['¿Cómo consulto tallas, precios o disponibilidad?', 'Abre la ficha del polo que te interesa y prepara tu consulta. Los precios y la disponibilidad se confirmarán cuando se habilite el canal comercial.'],
  ['¿Puedo proponer un diseño a pedido?', 'Sí. Puedes preparar una consulta con el modelo del auto, el año y la historia o el detalle que quieres llevar a la prenda.'],
] as const

export const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}.webp`
