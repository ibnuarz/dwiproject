# Post Editor Adjustments

## ✅ Perubahan yang Sudah Diterapkan

### 1. **Read Time - REMOVED** ❌
Field `readTime` sudah dihapus dari form create/edit post.

### 2. **H1 di Content - DISABLED** ✅
- RichText editor di field `content` sudah dikonfigurasi **TIDAK menampilkan H1**
- Available headers: H2, H3, H4, H5, H6
- **Title otomatis jadi H1** di frontend

### 3. **Title = H1 & Meta Title** ✅
- Field `title` sekarang punya label: **"Title (akan jadi H1 & Meta Title)"**
- Satu field untuk:
  - H1 di halaman artikel
  - Meta Title untuk SEO
- Field SEO terpisah sudah dihapus

### 4. **Slug - Customizable** ✅
- Slug sekarang bisa **diedit manual**
- Jika dikosongkan: auto-generate dari title
- Jika diisi: gunakan custom slug
- Label: "Kosongkan untuk auto-generate dari title, atau isi manual untuk custom URL"

### 5. **Tags - REMOVED** ❌
Field `tags` sudah dihapus dari form.

### 6. **Excerpt = Meta Description** ✅
- Field `excerpt` sekarang punya label: **"Excerpt (akan jadi Meta Description)"**
- Satu field untuk:
  - Excerpt di listing page
  - Meta Description untuk SEO
- Field SEO terpisah sudah dihapus

### 7. **Content - Add Relationship - REMOVED** ✅
RichText editor sudah dikonfigurasi tanpa relationship field.

### 8. **Content - Link Support** ✅
RichText editor sekarang support **link**:
- Sorot text → klik icon link → masukkan URL
- Format: `[text](url)`

### 9. **View Page Button** ✅
Setelah post **status = published**:
- Button **"Open live preview"** akan muncul di sidebar
- URL: `http://localhost:3000/insights/blog/{slug}`
- Hanya muncul jika status = published dan slug tersedia

---

## 🎨 Field Structure Baru

```typescript
Fields (urutan di form):
1. Title (H1 & Meta Title)
2. Slug (customizable, sidebar)
3. Excerpt (Meta Description)
4. Cover Image
5. Content (RichText: H2-H6, link, bold, italic, etc)
6. Category (relationship)
7. Author (group: name, title)
8. Publish Date
9. Status (sidebar)
```

---

## 📝 RichText Editor Elements

### ✅ Available Elements:
- **Headers**: H2, H3, H4, H5, H6
- **Lists**: Unordered, Ordered
- **Blockquote**
- **Link** ← NEW!
- **Text formatting**: Bold, Italic, Underline, Code

### ❌ Removed Elements:
- H1 (title sudah jadi H1)
- Relationship
- Upload inline

---

## 🚀 Cara Menggunakan Link di Content

1. Ketik text yang ingin dijadikan link
2. Sorot/select text tersebut
3. Klik icon **link** (🔗) di toolbar
4. Masukkan URL (contoh: `https://example.com`)
5. Klik Save/OK

---

## 🔄 Migration Notes

### Posts yang Sudah Ada:
- Field `readTime` akan **diabaikan** (tidak error)
- Field `tags` akan **diabaikan** (tidak error)
- Field `seo.metaTitle` akan **diabaikan** → gunakan `title`
- Field `seo.metaDescription` akan **diabaikan** → gunakan `excerpt`

### Posts Baru:
- Hanya field baru yang akan disimpan
- Lebih simple dan streamlined

---

## 🌐 Frontend Integration

Di frontend, saat render blog post:

```vue
<template>
  <article>
    <!-- Title otomatis jadi H1 -->
    <h1>{{ post.title }}</h1>
    
    <!-- Meta tags -->
    <Head>
      <title>{{ post.title }}</title>
      <meta name="description" :content="post.excerpt" />
    </Head>
    
    <!-- Content (H2-H6, dengan link support) -->
    <div v-html="post.content"></div>
  </article>
</template>
```

---

## 📞 Testing

1. **Create New Post**: http://localhost:3001/admin/collections/posts/create
2. **Test Slug**: 
   - Kosongkan → auto-generate
   - Isi manual → gunakan custom
3. **Test Link**: 
   - Add link di content
   - Verify link berfungsi di preview
4. **Test View Page**:
   - Set status = published
   - Klik "Open live preview" di sidebar
   - Harus buka: `http://localhost:3000/insights/blog/{slug}`

---

*Last Updated: February 9, 2026*
