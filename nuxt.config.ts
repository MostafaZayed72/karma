import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/color-mode'],

  runtimeConfig: {
    public: {
      siteUrl: 'https://karmamovers.com',
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      title: 'شركة الكارما | لنقل ورفع الموبيليا',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'شركة الكارما لنقل ورفع الموبيليا بالإسكندرية السيوف وجميع المحافظات — نقل عفشك بأمان واحترافية 100% بدون خدوش، أوناش هيدروليك لأعلى الأدوار، سيارات مغلقة، تغليف احترافي وعمالة مدربة خدمة 24 ساعة.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpg' },
      ],
    },
  },
})
