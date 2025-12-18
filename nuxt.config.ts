import { defineNuxtConfig } from 'nuxt/config'
import { resolve } from 'path'

export default defineNuxtConfig({
  css: [resolve(__dirname, 'assets/styles/index.scss')],

  app: {
    head: {
      title: 'Digital Studio - We Build Digital Experiences',
      meta: [
        { name: 'description', content: 'Creative digital studio crafting web, design & motion experiences.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in'
    }
  },

  compatibilityDate: '2024-11-01',
  devtools: { enabled: true }
})
