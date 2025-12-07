// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      "meta": [
        {
          "name": "viewport",
          "content": "width=device-width, initial-scale=1"
        },
        {
          "charset": "utf-8"
        }
      ],
      "link": [
        {
          rel: "preconnect", 
          href: "https://fonts.googleapis.com"
        },
        {
          rel: "preconnect", 
          href: "https://fonts.gstatic.com"
        },
        {
          rel: "stylesheet", 
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans:wght@300&display=swap"
        },
        {
          rel: "stylesheet", 
          href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@300;400;500;700&display=swap"
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;700&family=Sarabun:wght@300;400;500;700&display=swap"
        },
        {
          rel: 'stylesheet',
          href: 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css'
        }

      ],
      "style": [],
      "script": [],
      "noscript": []
    }
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],
  srcDir: 'src/',   // บอกว่า source code อยู่ในโฟลเดอร์ src
  css: ['@/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  components: {
    dirs: [
      '~/components',
    ]
  },
  devtools: { enabled: true }
})

