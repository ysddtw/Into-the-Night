// Render the Vue template as either a portable preview or a static Pages bundle.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { title, meta, site } from '../site.mjs'

const require = createRequire(import.meta.url)
const { parse } = require('vue/compiler-sfc')
const { createSSRApp } = require('vue')
const { renderToString } = require('vue/server-renderer')
const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const { descriptor, errors } = parse(read('app/app.vue'), { filename: 'app.vue' })
if (errors.length) throw errors[0]
const platforms = JSON.parse(read('app/platforms.json'))
const deploy = process.argv.includes('--pages')
const assets = deploy ? './' : './public/'
const app = createSSRApp({
  template: descriptor.template.content,
  setup: () => ({ platforms, images: assets + 'img/' })
})

function dataURI(file) {
  const type = { jpg: 'jpeg', png: 'png', svg: 'svg+xml' }[file.split('.').pop()]
  if (!type) throw Error('Unsupported image: ' + file)
  const data = readFileSync(new URL('public/' + file, root))
  return 'data:image/' + type + ';base64,' + data.toString('base64')
}
const markup = await renderToString(app)
const page = deploy ? markup : markup.replace(/\.\/public\/([^"')]+?\.(?:jpg|png|svg))/g,
  (_, file) => dataURI(file))
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const tags = meta.map(tag => '<meta ' + Object.entries(tag)
  .map(([key, value]) => key + '="' + escape(value) + '"').join(' ') + '>').join('\n  ')
const preview = `<!doctype html>
<html lang="zh-Hant-TW">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)}</title>
  ${tags}
  <link rel="canonical" href="${escape(site)}">
  <link rel="icon" type="image/jpeg" href="${deploy ? './logo.jpg' : dataURI('logo.jpg')}">
  <style>${read('app/assets/css/base.css')}</style>
</head>
<body>
${page}
</body>
</html>`
const output = deploy ? new URL('../pages/', import.meta.url) : root
if (deploy) {
  mkdirSync(output, { recursive: true })
  cpSync(new URL('public/', root), output, { recursive: true })
  writeFileSync(new URL('.nojekyll', output), '')
}
writeFileSync(new URL('index.html', output), preview)
