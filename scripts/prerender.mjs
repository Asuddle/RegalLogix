// Runs after `vite build`.
//   dist/index.html  home page with its content already in the HTML, readable before any JavaScript runs
//   dist/app.html    empty shell that vercel.json serves for every other route
import { readFile, rm, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const ssr = new URL('../dist-ssr/', import.meta.url)

const shell = await readFile(new URL('index.html', dist), 'utf8')
const slot = '<div id="root"></div>'
if (!shell.includes(slot)) throw new Error(`prerender: ${slot} not found in dist/index.html`)

const { render } = await import(new URL('entry-server.js', ssr))
await writeFile(new URL('app.html', dist), shell)
await writeFile(new URL('index.html', dist), shell.replace(slot, () => `<div id="root">${render('/')}</div>`))
await rm(ssr, { recursive: true })
console.log('prerender: wrote dist/index.html and dist/app.html')
