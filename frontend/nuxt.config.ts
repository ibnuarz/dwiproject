export default defineNuxtConfig({
  compatibilityDate: '2026-01-18',
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],

  css: ['~/assets/tailwind.css'],

  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },

  vite: {
    server: {
      hmr: {
        clientPort: 443,
        protocol: 'wss',
      },
      allowedHosts: [
        '.ngrok-free.app',
        '.ngrok.io',
      ],
    },
    build: {
      cssCodeSplit: true
    }
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' }
      ]
    }
  },

  runtimeConfig: {
    public: {
      baseUrl: process.env.BASE_URL || 'https://dwiantocapital.com',
      cmsUrl: process.env.CMS_URL || 'http://localhost:3001'
    }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  experimental: {
    payloadExtraction: true
  },

  nitro: {
    compressPublicAssets: true,
    minify: true
  },

  i18n: {
    bundle: {
      optimizeTranslationDirective: true,
      compositionOnly: true
    },
    locales: [
      { 
        code: 'en', 
        language: 'en-US', 
        name: 'English'
      },
      { 
        code: 'zh', 
        language: 'zh-CN', 
        name: '中文'
      },
      { 
        code: 'ar', 
        language: 'ar-SA', 
        name: 'العربية',
        dir: 'rtl'
      }
    ],
    defaultLocale: 'en',
    strategy: 'prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: true,
      fallbackLocale: 'en',
      cookieCrossOrigin: false,
      cookieSecure: false
    },
    vueI18n: './i18n.config.ts'
  }
})
