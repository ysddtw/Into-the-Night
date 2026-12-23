export const title = '應聲倒地 On the Floor | 冬夜'
const description = '應聲倒地 On the Floor 單曲〈冬夜〉已上架，立即選擇你的串流服務收聽。'
const url = new URL(process.env.NUXT_PUBLIC_SITE_URL || 'https://ysddtw.github.io/Into-the-Night/')
url.pathname = url.pathname.replace(/\/+$/, '') + '/'
export const site = url.href
export const baseURL = (process.env.NUXT_APP_BASE_URL || url.pathname).replace(/\/+$/, '') + '/'
const image = new URL('logo.jpg', site).href
export const meta = [
  { name: 'theme-color', content: '#0b141a' },
  { name: 'description', content: description },
  { property: 'og:type', content: 'website' },
  { property: 'og:url', content: site },
  { property: 'og:title', content: title },
  { property: 'og:description', content: description },
  { property: 'og:image', content: image },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:url', content: site },
  { name: 'twitter:title', content: title },
  { name: 'twitter:description', content: description },
  { name: 'twitter:image', content: image }
]
