# Phase 2: Backend & CMS Integration - Implementation Plan

## 📋 Overview

Dokumen ini menjelaskan rencana implementasi **Fase 2** project DWI: Setup Payload CMS dengan MongoDB Atlas dan integrasi dengan frontend Nuxt 3.

---

## 🎯 Tujuan Fase 2

1. Setup **Payload CMS** sebagai headless CMS
2. Integrasi dengan **MongoDB Atlas**
3. Buat **Collection Schemas** untuk blog/artikel
4. Setup **Admin Panel** untuk content management
5. **API Integration** antara Payload dan Nuxt
6. Implementasi **dynamic content** dari CMS

---

## 🛠 Tech Stack (Backend)

- **Payload CMS** v2.x - Modern headless CMS
- **MongoDB Atlas** - Cloud database
- **Express.js** - Web server (built-in Payload)
- **TypeScript** - Type-safe backend
- **Node.js** v20.x - Runtime environment

---

## 📁 Struktur Project (Setelah Fase 2)

```
dwiproject/
├── frontend/              # Nuxt 3 (dari Fase 1)
├── backend/               # Payload CMS (Fase 2)
│   ├── src/
│   │   ├── collections/   # Schema definitions
│   │   │   ├── Posts.ts
│   │   │   ├── Media.ts
│   │   │   └── Users.ts
│   │   ├── payload.config.ts
│   │   └── server.ts
│   ├── .env
│   └── package.json
└── doc/                   # Documentation
```

---

## 🚀 Implementation Steps

### Step 1: MongoDB Atlas Setup

#### 1.1 Create MongoDB Atlas Account
1. Kunjungi [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up atau login
3. Create new cluster (Free tier tersedia)

#### 1.2 Database Configuration
```
Database Name: dwi_cms
Collections:
  - posts
  - media
  - users
  - payload-preferences
  - payload-migrations
```

#### 1.3 Get Connection String
Format:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/dwi_cms?retryWrites=true&w=majority
```

**⚠️ PENTING**: Simpan connection string ini dengan aman!

#### 1.4 Network Access
- Whitelist IP address atau allow access from anywhere (0.0.0.0/0) untuk development
- Untuk production, restrict ke IP VPS saja

---

### Step 2: Payload CMS Setup

#### 2.1 Initialize Payload Project

```powershell
# Di root project
cd d:\temp\dwiproject
npx create-payload-app@latest backend
```

Pilih options:
- Template: `blank`
- Database: `MongoDB`
- Language: `TypeScript`

#### 2.2 Install Dependencies

```powershell
cd backend
npm install
```

Additional packages:
```powershell
npm install @payloadcms/richtext-slate dotenv
```

#### 2.3 Environment Configuration

Create `backend/.env`:
```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dwi_cms

# Payload Configuration
PAYLOAD_SECRET=your-super-secret-key-here-min-32-chars
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3001

# CORS (Allow frontend access)
CORS_ORIGINS=http://localhost:3000

# Admin User (untuk first-time setup)
PAYLOAD_PUBLIC_ADMIN_EMAIL=admin@yoursite.com
PAYLOAD_PUBLIC_ADMIN_PASSWORD=SecurePassword123!
```

Generate secret key:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

### Step 3: Collection Schemas

#### 3.1 Posts Collection (Blog Articles)

`backend/src/collections/Posts.ts`:
```typescript
import { CollectionConfig } from 'payload/types'

const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'publishedAt', 'author'],
  },
  access: {
    read: () => true, // Public access
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    // Title (multi-language)
    {
      name: 'title',
      type: 'group',
      label: 'Title',
      fields: [
        { name: 'id', type: 'text', label: 'Indonesian', required: true },
        { name: 'zh', type: 'text', label: 'Chinese' },
        { name: 'ar', type: 'text', label: 'Arabic' },
      ],
    },
    // Slug (URL-friendly)
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    // Featured Image
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Featured Image',
    },
    // Excerpt (multi-language)
    {
      name: 'excerpt',
      type: 'group',
      label: 'Excerpt',
      fields: [
        { name: 'id', type: 'textarea', label: 'Indonesian' },
        { name: 'zh', type: 'textarea', label: 'Chinese' },
        { name: 'ar', type: 'textarea', label: 'Arabic' },
      ],
    },
    // Content (multi-language with rich text)
    {
      name: 'content',
      type: 'group',
      label: 'Content',
      fields: [
        { 
          name: 'id', 
          type: 'richText', 
          label: 'Indonesian',
          required: true 
        },
        { name: 'zh', type: 'richText', label: 'Chinese' },
        { name: 'ar', type: 'richText', label: 'Arabic' },
      ],
    },
    // Author
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    // Status
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    // Published Date
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Published Date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    // SEO Fields
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          label: 'Meta Title',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          label: 'Meta Description',
        },
        {
          name: 'keywords',
          type: 'text',
          label: 'Keywords (comma-separated)',
        },
      ],
    },
  ],
  timestamps: true,
}

export default Posts
```

#### 3.2 Media Collection

`backend/src/collections/Media.ts`:
```typescript
import { CollectionConfig } from 'payload/types'

const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticURL: '/media',
    staticDir: 'media',
    mimeTypes: ['image/*'],
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 768,
        height: 512,
        position: 'centre',
      },
      {
        name: 'feature',
        width: 1200,
        height: 630,
        position: 'centre',
      },
    ],
    adminThumbnail: 'thumbnail',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alt Text',
    },
  ],
}

export default Media
```

#### 3.3 Users Collection

Users collection biasanya sudah ada default dari Payload, tapi bisa di-customize:

`backend/src/collections/Users.ts`:
```typescript
import { CollectionConfig } from 'payload/types'

const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
    },
  ],
}

export default Users
```

---

### Step 4: Payload Configuration

`backend/src/payload.config.ts`:
```typescript
import { buildConfig } from 'payload/config'
import path from 'path'
import Posts from './collections/Posts'
import Media from './collections/Media'
import Users from './collections/Users'

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3001',
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- DWI CMS',
      favicon: '/favicon.ico',
      ogImage: '/og-image.jpg',
    },
  },
  collections: [
    Posts,
    Media,
    Users,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, 'generated-schema.graphql'),
  },
  cors: [
    process.env.CORS_ORIGINS || 'http://localhost:3000',
  ],
  csrf: [
    process.env.CORS_ORIGINS || 'http://localhost:3000',
  ],
  db: {
    connectionString: process.env.MONGODB_URI,
  },
})
```

---

### Step 5: Server Setup

`backend/src/server.ts`:
```typescript
import express from 'express'
import payload from 'payload'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

// Redirect root to Admin panel
app.get('/', (_, res) => {
  res.redirect('/admin')
})

const start = async () => {
  // Initialize Payload
  await payload.init({
    secret: process.env.PAYLOAD_SECRET!,
    express: app,
    onInit: async () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`)
    },
  })

  // Add your own express routes here

  app.listen(3001, async () => {
    console.log('Server listening on port 3001')
    console.log(`Admin panel: http://localhost:3001/admin`)
  })
}

start()
```

---

### Step 6: Frontend Integration

#### 6.1 Create API Composable

`frontend/composables/usePayloadAPI.ts`:
```typescript
export const usePayloadAPI = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  const getPosts = async (locale: string, limit = 10) => {
    try {
      const response = await $fetch(`${apiBase}/api/posts`, {
        params: {
          limit,
          where: {
            status: { equals: 'published' }
          },
          sort: '-publishedAt'
        }
      })
      return response
    } catch (error) {
      console.error('Error fetching posts:', error)
      return { docs: [] }
    }
  }

  const getPostBySlug = async (slug: string, locale: string) => {
    try {
      const response = await $fetch(`${apiBase}/api/posts`, {
        params: {
          where: {
            slug: { equals: slug },
            status: { equals: 'published' }
          },
          limit: 1
        }
      })
      return response.docs[0] || null
    } catch (error) {
      console.error('Error fetching post:', error)
      return null
    }
  }

  return {
    getPosts,
    getPostBySlug
  }
}
```

#### 6.2 Update Blog List Page

`frontend/pages/blog/index.vue`:
```typescript
<script setup lang="ts">
const { t, locale } = useI18n()
const { getPosts } = usePayloadAPI()

const loading = ref(true)
const articles = ref([])

onMounted(async () => {
  loading.value = true
  const response = await getPosts(locale.value)
  articles.value = response.docs.map((post: any) => ({
    id: post.id,
    slug: post.slug,
    title: post.title[locale.value] || post.title.id,
    excerpt: post.excerpt[locale.value] || post.excerpt.id,
    publishedAt: post.publishedAt,
    featuredImage: post.featuredImage?.url
  }))
  loading.value = false
})
</script>
```

#### 6.3 Update Blog Detail Page

`frontend/pages/blog/[slug].vue`:
```typescript
<script setup lang="ts">
const { locale } = useI18n()
const route = useRoute()
const { getPostBySlug } = usePayloadAPI()

const loading = ref(true)
const article = ref(null)

onMounted(async () => {
  loading.value = true
  const post = await getPostBySlug(route.params.slug as string, locale.value)
  
  if (post) {
    article.value = {
      id: post.id,
      slug: post.slug,
      title: post.title[locale.value] || post.title.id,
      content: post.content[locale.value] || post.content.id,
      excerpt: post.excerpt[locale.value] || post.excerpt.id,
      publishedAt: post.publishedAt,
      featuredImage: post.featuredImage?.url,
      author: post.author?.name
    }
  }
  
  loading.value = false
})
</script>
```

---

## 🧪 Testing Checklist

### Backend Testing
- [ ] MongoDB Atlas connection berhasil
- [ ] Payload admin panel accessible di `/admin`
- [ ] Bisa create user pertama
- [ ] Bisa login ke admin panel
- [ ] Bisa create/edit/delete posts
- [ ] Bisa upload media
- [ ] API endpoints return correct data

### Frontend Testing
- [ ] Blog list page menampilkan posts dari CMS
- [ ] Blog detail page menampilkan content yang benar
- [ ] Multi-language switching berfungsi
- [ ] Images dari CMS ter-load dengan baik
- [ ] SEO meta tags ter-generate dari CMS data

---

## 🚀 Running the Project (After Phase 2)

### Terminal 1: Backend (Payload CMS)
```powershell
cd backend
npm run dev
# Runs on http://localhost:3001
```

### Terminal 2: Frontend (Nuxt)
```powershell
cd frontend
npm run dev
# Runs on http://localhost:3000
```

### Access Points
- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3001/admin
- **API**: http://localhost:3001/api

---

## 📦 Deployment Strategy (Phase 2)

### Option 1: Separate Deployment
- **Frontend**: Vercel/Netlify (SSG/SSR)
- **Backend**: VPS (PM2 + Nginx)
- **Database**: MongoDB Atlas

### Option 2: Monolith Deployment (VPS)
- Both frontend & backend di same server
- Nginx reverse proxy:
  - Domain.com → Frontend
  - Domain.com/api → Backend API
  - Domain.com/admin → Admin Panel

### Option 3: Docker
Docker Compose untuk run semua services:
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - API_BASE_URL=http://backend:3001
  
  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      - MONGODB_URI=${MONGODB_URI}
      - PAYLOAD_SECRET=${PAYLOAD_SECRET}
```

---

## ⚠️ Yang Perlu Disiapkan oleh Anda

### 1. MongoDB Atlas
- [ ] Create account
- [ ] Setup cluster
- [ ] Get connection string
- [ ] Configure network access

### 2. Admin Credentials
- [ ] Tentukan email admin
- [ ] Tentukan password yang kuat
- [ ] Catat credentials dengan aman

### 3. Environment Variables
- [ ] Generate PAYLOAD_SECRET
- [ ] Configure MONGODB_URI
- [ ] Setup CORS origins

### 4. Content Population
Setelah CMS ready:
- [ ] Create blog posts dalam 3 bahasa
- [ ] Upload featured images
- [ ] Set proper SEO meta
- [ ] Test publishing workflow

---

## 🔗 Useful Resources

- [Payload CMS Documentation](https://payloadcms.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Payload + Nuxt Integration Guide](https://payloadcms.com/blog/nuxt-3)

---

## 📧 Next Steps

Setelah dokumentasi ini dibaca dan dipahami:

1. **Siapkan MongoDB Atlas** (Anda handle ini)
2. **Berikan connection string** kepada saya
3. **Saya akan setup Payload CMS** dengan configurations di atas
4. **Testing bersama** untuk memastikan semua bekerja
5. **Content population** (Anda handle via admin panel)

---

**Ready untuk Phase 2?** 🚀

Mari kita diskusikan timeline dan hal-hal yang perlu disiapkan!
