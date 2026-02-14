# DWI Project - Frontend Documentation

## 📋 Daftar Isi

1. [Gambaran Umum](#gambaran-umum)
2. [Teknologi Stack](#teknologi-stack)
3. [Struktur Project](#struktur-project)
4. [Instalasi & Setup](#instalasi--setup)
5. [Fitur Utama](#fitur-utama)
6. [Konfigurasi](#konfigurasi)
7. [Development Guide](#development-guide)
8. [Deployment](#deployment)

---

## 🎯 Gambaran Umum

Project ini adalah landing page multi-bahasa yang dibangun dengan **Nuxt 3**, mendukung **3 bahasa** (Indonesia, Mandarin, dan Arab), dilengkapi dengan fitur **SEO optimization** dan siap terintegrasi dengan **Headless CMS** (Payload CMS).

### Fase Development

**FASE 1 (SAAT INI)**: Frontend Statis
- ✅ Setup Nuxt 3 dengan Tailwind CSS
- ✅ Konfigurasi multi-bahasa (i18n)
- ✅ Komponen dasar (Header, Footer, Language Switcher)
- ✅ Halaman statis (Home, About, Blog, Contact)
- ✅ SEO optimization setup
- ✅ RTL support untuk bahasa Arab

**FASE 2 (NEXT)**: Backend & CMS Integration
- Setup Payload CMS
- Integrasi database MongoDB Atlas
- Dynamic content dari CMS
- Admin panel untuk manage blog

---

## 🛠 Teknologi Stack

### Core Framework
- **Nuxt 3** v3.11.2 - Vue.js framework dengan SSR/SSG
- **Vue 3** v3.4.27 - Progressive JavaScript framework
- **TypeScript** - Type-safe development

### Styling
- **Tailwind CSS** v3.x - Utility-first CSS framework
- **@tailwindcss/typography** - Beautiful typographic defaults

### Internationalization
- **@nuxtjs/i18n** v8.3.1 - Multi-language support
- Support untuk LTR (Indonesia, Mandarin) dan RTL (Arab)

### SEO
- **@nuxtjs/seo** v2.0.0-rc.8 - Comprehensive SEO toolkit
- Auto-generated sitemap
- Meta tags management
- Structured data support

### Development Tools
- **@nuxt/devtools** - Enhanced development experience
- **Hot Module Replacement (HMR)** - Fast development iteration

---

## 📁 Struktur Project

```
frontend/
├── assets/
│   └── css/
│       └── tailwind.css          # Tailwind configuration & custom styles
├── components/
│   ├── LanguageSwitcher.vue      # Language selector dropdown
│   ├── TheHeader.vue             # Main navigation header
│   └── TheFooter.vue             # Footer component
├── layouts/
│   └── default.vue               # Default layout template
├── locales/
│   ├── id.json                   # Indonesian translations
│   ├── zh.json                   # Chinese translations
│   └── ar.json                   # Arabic translations
├── pages/
│   ├── index.vue                 # Homepage (/)
│   ├── about.vue                 # About page (/about)
│   ├── contact.vue               # Contact page (/contact)
│   └── blog/
│       ├── index.vue             # Blog listing (/blog)
│       └── [slug].vue            # Blog detail (/blog/:slug)
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── app.vue                       # Root component
├── nuxt.config.ts                # Nuxt configuration
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## 🚀 Instalasi & Setup

### Prerequisites
- **Node.js** v20.x atau lebih tinggi (recommended v20.19.0+)
- **npm** v10.x atau **yarn** v1.22.x
- **Git** (optional)

### Langkah Instalasi

1. **Clone atau navigasi ke folder project**
   ```powershell
   cd d:\temp\dwiproject\frontend
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

   Atau menggunakan Yarn:
   ```powershell
   yarn install
   ```

3. **Copy environment file**
   ```powershell
   Copy-Item .env.example .env
   ```

4. **Edit file `.env`** sesuai kebutuhan
   ```env
   API_BASE_URL=http://localhost:3001
   NUXT_PUBLIC_SITE_URL=https://yoursite.com
   NUXT_PUBLIC_SITE_NAME=DWI Project
   ```

5. **Run development server**
   ```powershell
   npm run dev
   ```

6. **Buka browser ke** `http://localhost:3000`

---

## ✨ Fitur Utama

### 1. Multi-Language Support (i18n)

#### Bahasa yang Didukung
- 🇮🇩 **Bahasa Indonesia** (default)
- 🇨🇳 **中文 (Mandarin)**
- 🇸🇦 **العربية (Arabic)** dengan RTL support

#### Cara Menambah/Edit Translasi

Edit file di folder `locales/`:
```json
// locales/id.json
{
  "nav": {
    "home": "Beranda",
    "about": "Tentang"
  }
}
```

#### Penggunaan dalam Component
```vue
<template>
  <h1>{{ t('nav.home') }}</h1>
</template>

<script setup>
const { t } = useI18n()
</script>
```

#### URL Structure
- Indonesia (default): `/`, `/about`, `/blog`
- Mandarin: `/zh`, `/zh/about`, `/zh/blog`
- Arabic: `/ar`, `/ar/about`, `/ar/blog`

### 2. Language Switcher

Komponen dropdown untuk switch bahasa dengan:
- Flag emoji untuk setiap bahasa
- Smooth transition
- Preserve current page saat switch
- Auto-close saat klik di luar

### 3. SEO Optimization

#### Built-in Features
- Server-Side Rendering (SSR)
- Auto-generated meta tags
- Sitemap generation
- Robots.txt
- OpenGraph tags
- Twitter Card tags

#### Cara Menggunakan SEO per Page
```vue
<script setup>
useHead({
  title: 'Page Title',
  meta: [
    { name: 'description', content: 'Page description' },
    { property: 'og:title', content: 'OG Title' }
  ]
})
</script>
```

### 4. Responsive Design

- Mobile-first approach
- Breakpoints:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px
  - `2xl`: 1536px

### 5. RTL Support (Arabic)

Otomatis mendeteksi bahasa Arab dan mengubah direction:
- HTML attribute `dir="rtl"`
- Font khusus untuk Arabic (Cairo)
- Layout yang di-flip untuk RTL
- Icon rotation untuk RTL

---

## ⚙️ Konfigurasi

### Nuxt Config (`nuxt.config.ts`)

#### Menambah Module Baru
```typescript
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    // Tambah module baru di sini
  ]
})
```

#### Konfigurasi Runtime
```typescript
runtimeConfig: {
  // Private keys (server-only)
  apiSecret: '',
  
  // Public keys (exposed to client)
  public: {
    apiBase: process.env.API_BASE_URL || 'http://localhost:3001'
  }
}
```

### Tailwind Config (`tailwind.config.js`)

#### Custom Colors
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        // ... hingga 950
      }
    }
  }
}
```

#### Custom Utility Classes
Tambahkan di `assets/css/tailwind.css`:
```css
@layer components {
  .btn-custom {
    @apply px-6 py-3 bg-blue-600 text-white rounded-lg;
  }
}
```

---

## 💻 Development Guide

### Menambah Page Baru

1. Buat file di folder `pages/`:
   ```vue
   <!-- pages/services.vue -->
   <template>
     <div>
       <h1>{{ t('nav.services') }}</h1>
     </div>
   </template>
   
   <script setup>
   const { t } = useI18n()
   
   useHead({
     title: t('nav.services')
   })
   </script>
   ```

2. Tambah translasi di `locales/*.json`:
   ```json
   {
     "nav": {
       "services": "Layanan"
     }
   }
   ```

3. Tambah link di navigation (`components/TheHeader.vue`)

### Menambah Component Baru

1. Buat file di `components/`:
   ```vue
   <!-- components/FeatureCard.vue -->
   <template>
     <div class="bg-white p-6 rounded-lg shadow">
       <slot />
     </div>
   </template>
   ```

2. Auto-import (tidak perlu import manual):
   ```vue
   <template>
     <FeatureCard>Content here</FeatureCard>
   </template>
   ```

### Best Practices

#### 1. Component Naming
- PascalCase untuk file: `FeatureCard.vue`
- Prefix `The` untuk singleton: `TheHeader.vue`

#### 2. Composables
Buat reusable logic di `composables/`:
```typescript
// composables/useApi.ts
export const useApi = () => {
  const config = useRuntimeConfig()
  
  const fetchData = async (endpoint: string) => {
    return await $fetch(`${config.public.apiBase}${endpoint}`)
  }
  
  return { fetchData }
}
```

#### 3. Type Safety
```typescript
// types/blog.ts
export interface BlogPost {
  id: number
  title: string
  slug: string
  content: string
  publishedAt: string
}
```

---

## 📦 Build & Deployment

### Build untuk Production

```powershell
# Generate static site (SSG)
npm run generate

# Atau build SSR
npm run build
```

Output akan ada di folder `.output/`

### Preview Production Build

```powershell
npm run preview
```

### Deployment Options

#### 1. Vercel (Recommended untuk Nuxt)
```powershell
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### 2. Netlify
```powershell
# Build command
npm run generate

# Publish directory
.output/public
```

#### 3. VPS dengan PM2

1. **Upload files ke VPS**
2. **Install dependencies**
   ```bash
   npm ci --production
   ```

3. **Build**
   ```bash
   npm run build
   ```

4. **Start dengan PM2**
   ```bash
   pm2 start ecosystem.config.js
   ```

Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'dwi-frontend',
    script: './.output/server/index.mjs',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
```

#### 4. Docker

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
```

Build & Run:
```powershell
docker build -t dwi-frontend .
docker run -p 3000:3000 dwi-frontend
```

---

## 🔧 Troubleshooting

### Port sudah digunakan
```powershell
# Ganti port
npm run dev -- -p 3001
```

### Clear cache
```powershell
Remove-Item -Recurse -Force .nuxt, .output, node_modules/.cache
npm run dev
```

### Node version mismatch
Pastikan menggunakan Node.js v20.19.0 atau lebih tinggi untuk Nuxt 4.
Untuk Nuxt 3, minimal Node.js v16.x

---

## 📝 Scripts

```json
{
  "dev": "nuxt dev",              // Development server
  "build": "nuxt build",          // Build untuk production (SSR)
  "generate": "nuxt generate",    // Generate static site (SSG)
  "preview": "nuxt preview",      // Preview production build
  "postinstall": "nuxt prepare"   // Generate types
}
```

---

## 🎨 Customization Guide

### Mengganti Warna Theme

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
    // dst...
  }
}
```

### Mengganti Font

1. Import font di `assets/css/tailwind.css`:
   ```css
   @import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
   ```

2. Update Tailwind config:
   ```javascript
   fontFamily: {
     sans: ['Your Font', 'sans-serif']
   }
   ```

### Logo & Branding

Replace SVG logo di:
- `components/TheHeader.vue`
- `components/TheFooter.vue`

---

## 🔗 Links & Resources

- [Nuxt 3 Documentation](https://nuxt.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vue 3 Documentation](https://vuejs.org/)
- [Nuxt i18n Module](https://i18n.nuxtjs.org/)

---

## 📧 Support

Untuk pertanyaan atau issue, hubungi tim development.

---

**Last Updated**: January 2026
**Version**: 1.0.0 (Phase 1)
