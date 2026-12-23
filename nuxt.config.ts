import { baseURL, meta, site, title } from './site.mjs'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/ui', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css', '~/assets/css/base.css'],
  nitro: { preset: 'github-pages' },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'zh-Hant-TW' },
      title,
      meta,
      link: [
        { rel: 'canonical', href: site },
        { rel: 'icon', type: 'image/jpeg', href: baseURL + 'logo.jpg' }
      ]
    }
  }
})
