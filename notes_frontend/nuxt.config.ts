/* https://nuxt.com/docs/api/configuration/nuxt-config */
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Ocean Notes',
      meta: [
        { name: 'description', content: 'Create, edit, and view notes with a modern Ocean theme.' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      NUXT_PUBLIC_API_BASE: process.env.NUXT_PUBLIC_API_BASE || '',
      NUXT_PUBLIC_BACKEND_URL: process.env.NUXT_PUBLIC_BACKEND_URL || '',
      NUXT_PUBLIC_FRONTEND_URL: process.env.NUXT_PUBLIC_FRONTEND_URL || '',
      NUXT_PUBLIC_WS_URL: process.env.NUXT_PUBLIC_WS_URL || '',
      NUXT_PUBLIC_NODE_ENV: process.env.NUXT_PUBLIC_NODE_ENV || process.env.NODE_ENV || 'development',
      NUXT_PUBLIC_NEXT_TELEMETRY_DISABLED: process.env.NUXT_PUBLIC_NEXT_TELEMETRY_DISABLED || '',
      NUXT_PUBLIC_ENABLE_SOURCE_MAPS: process.env.NUXT_PUBLIC_ENABLE_SOURCE_MAPS || '',
      NUXT_PUBLIC_PORT: process.env.NUXT_PUBLIC_PORT || '',
      NUXT_PUBLIC_TRUST_PROXY: process.env.NUXT_PUBLIC_TRUST_PROXY || '',
      NUXT_PUBLIC_LOG_LEVEL: process.env.NUXT_PUBLIC_LOG_LEVEL || '',
      NUXT_PUBLIC_HEALTHCHECK_PATH: process.env.NUXT_PUBLIC_HEALTHCHECK_PATH || '',
      NUXT_PUBLIC_FEATURE_FLAGS: process.env.NUXT_PUBLIC_FEATURE_FLAGS || '',
      NUXT_PUBLIC_EXPERIMENTS_ENABLED: process.env.NUXT_PUBLIC_EXPERIMENTS_ENABLED || '',
    }
  },
  nitro: {
    routeRules: {
      '/**': {
        headers: {
          'Access-Control-Allow-Origin': '*',
        },
      },
    },
  },
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
      port: 3000,
    },
  },
});
