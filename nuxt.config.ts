import tailwindcss from '@tailwindcss/vite'

const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/fonts', 'motion-v/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['three'] },
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'pt-AO' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL.replace(/\/$/, '')}/favicon.svg` }],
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
