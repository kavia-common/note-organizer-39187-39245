# Ocean Notes Frontend (Nuxt 3)

Features:
- Ocean Professional theme (primary #2563EB, secondary/success #F59E0B, error #EF4444, background #f9fafb, surface #ffffff, text #111827)
- Responsive layout: sidebar navigation + header + main content
- Pages: Notes list, Create/Edit, View
- LocalStorage mock data when no API is configured
- API base configurable via NUXT_PUBLIC_API_BASE (fallbacks to NUXT_PUBLIC_BACKEND_URL)
- Smooth transitions, rounded corners, subtle shadows and gradients

Environment variables used (public):
- NUXT_PUBLIC_API_BASE
- NUXT_PUBLIC_BACKEND_URL
- NUXT_PUBLIC_FRONTEND_URL
- NUXT_PUBLIC_WS_URL
- NUXT_PUBLIC_NODE_ENV
- NUXT_PUBLIC_NEXT_TELEMETRY_DISABLED
- NUXT_PUBLIC_ENABLE_SOURCE_MAPS
- NUXT_PUBLIC_PORT
- NUXT_PUBLIC_TRUST_PROXY
- NUXT_PUBLIC_LOG_LEVEL
- NUXT_PUBLIC_HEALTHCHECK_PATH
- NUXT_PUBLIC_FEATURE_FLAGS (comma-separated, e.g., `newEditor=1,beta=0`)
- NUXT_PUBLIC_EXPERIMENTS_ENABLED

Run:
- npm install
- npm run dev
- npm run build && npm run preview
