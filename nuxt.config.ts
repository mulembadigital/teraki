import tailwindcss from '@tailwindcss/vite'

const baseURL = process.env.NUXT_APP_BASE_URL || '/'
const strapiUrl = process.env.STRAPI_URL || ''
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://teraki.org'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/fonts', 'motion-v/nuxt', '@nuxtjs/strapi'],
  strapi: {
    url: strapiUrl,
    prefix: '/api',
    version: 'v5',
  },
  runtimeConfig: {
    public: {
      cmsUrl: strapiUrl,
      siteUrl,
    },
  },
  nitro: {
    prerender: {
      routes: ['/sitemap.xml'],
    },
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['three'] },
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'pt-AO' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL.replace(/\/$/, '')}/favicon.svg` },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${baseURL.replace(/\/$/, '')}/favicon-32x32.png` },
        { rel: 'icon', type: 'image/x-icon', href: `${baseURL.replace(/\/$/, '')}/favicon.ico` },
        { rel: 'apple-touch-icon', sizes: '180x180', href: `${baseURL.replace(/\/$/, '')}/apple-touch-icon.png` },
      ],
      meta: [
        { name: 'theme-color', content: '#151515' },
      ],
      script: [
        {
          innerHTML:
            "try{var t=localStorage.getItem('teraki-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}",
        },
      ],
    },
  },
})
