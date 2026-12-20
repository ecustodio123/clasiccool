import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { products, productPath } from './catalog'

const root = document.getElementById('root')!
const path = location.pathname.replace(/\/?$/, '/')
const page = products.find(product => productPath(product) === path)
const app = <StrictMode><App page={page} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
