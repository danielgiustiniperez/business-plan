import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  // The app sits entirely behind a password, so server-side rendering adds nothing.
  ssr: false,
  components: [{ path: '~/components', pathPrefix: false }],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  // Overridden at runtime by the NUXT_* variables documented in .env.example.
  runtimeConfig: {
    sitePassword: '',
    sessionSecret: '',
    dataDirectory: 'data',
  },
  compatibilityDate: '2026-12-28',
  vite: { plugins: [tailwindcss()] },
  typescript: { strict: true },
  eslint: { config: { stylistic: true } },
})
