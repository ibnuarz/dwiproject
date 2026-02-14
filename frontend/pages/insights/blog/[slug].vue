<script setup>
const route = useRoute()
const config = useRuntimeConfig()
const { locale } = useI18n()

// Fetch post data from CMS
const { data: post, error } = await useFetch(`${config.public.cmsUrl}/api/posts`, {
  query: {
    where: {
      slug: {
        equals: route.params.slug
      },
      status: {
        equals: 'published'
      }
    },
    limit: 1,
    locale: locale.value
  },
  transform: (data) => data?.docs?.[0] || null
})

// Redirect to 404 if post not found
if (!post.value) {
  throw createError({
    statusCode: 404,
    message: 'Blog post not found'
  })
}

// Format date
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return new Intl.DateTimeFormat(locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

// Get category name
const categoryName = computed(() => {
  if (typeof post.value?.category === 'string') {
    return post.value.category
  }
  return post.value?.category?.name || 'Uncategorized'
})

// Get cover image URL
const getCoverImageUrl = (coverImage) => {
  if (!coverImage) return '/img/insight/b1.avif'
  
  if (typeof coverImage === 'object' && coverImage.url) {
    return coverImage.url.startsWith('http') ? coverImage.url : `${config.public.cmsUrl}${coverImage.url}`
  }
  
  if (typeof coverImage === 'string') {
    return coverImage.startsWith('http') ? coverImage : `${config.public.cmsUrl}${coverImage}`
  }
  
  return '/img/insight/b1.avif'
}

// SEO Meta
useSEO({
  title: post.value?.title || 'Blog Post',
  description: post.value?.excerpt || '',
  ogImage: post.value?.coverImage?.url || '/og-default.jpg',
  ogType: 'article'
})
</script>

<template>
  <div v-if="post">
    <!-- Hero Section with Background Image (Background kota) -->
    <section class="relative text-white py-20 bg-insights-hero bg-cover bg-center bg-fixed">
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white/95 backdrop-blur-sm rounded-lg p-8 md:p-12">
          <!-- Category and Date -->
          <div class="flex flex-wrap items-center gap-3 mb-6">
            <span class="bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full">
              {{ categoryName }}
            </span>
            <span class="text-gray-500 text-sm">
              {{ formatDate(post.publishedAt) }}
            </span>
          </div>

          <!-- Title (H1) -->
          <h1 class="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            {{ post.title }}
          </h1>

          <!-- Excerpt -->
          <p class="text-xl text-gray-600 mb-6 leading-relaxed">
            {{ post.excerpt }}
          </p>

          <!-- Author Info -->
          <div class="flex items-center gap-4 text-gray-600" v-if="post.author">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
              </svg>
              <span>{{ post.author.name }} - {{ post.author.title }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Article Content -->
    <article class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Cover Image -->
        <img 
          v-if="post.coverImage"
          :src="getCoverImageUrl(post.coverImage)" 
          :alt="post.title" 
          class="w-full h-96 max-h-[400px] object-cover rounded-lg mb-12 shadow-lg"
        >

        <!-- Rich Text Content -->
        <div class="prose prose-lg max-w-none">
          <div class="article-content">
            <div v-if="typeof post.content === 'string'" v-html="post.content"></div>
            <div v-else-if="Array.isArray(post.content)">
              <RichTextRenderer :content="post.content" />
            </div>
            <p v-else class="text-gray-500 italic">No content available</p>
          </div>
        </div>

        <!-- Back to Insights -->
        <div class="mt-12 pt-8 border-t border-gray-200">
          <NuxtLink 
            to="/insights" 
            class="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            {{ locale === 'en' ? 'Back to Insights' : locale === 'zh' ? '返回洞察' : 'Kembali ke Insights' }}
          </NuxtLink>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
/* Article Content Styling */
:deep(.article-content) {
  @apply text-gray-700 leading-relaxed;
}

:deep(.article-content h2) {
  @apply text-3xl font-bold text-gray-900 mt-12 mb-6;
}

:deep(.article-content h3) {
  @apply text-2xl font-bold text-gray-900 mt-8 mb-4;
}

:deep(.article-content h4) {
  @apply text-xl font-bold text-gray-900 mt-6 mb-3;
}

:deep(.article-content h5) {
  @apply text-lg font-bold text-gray-900 mt-6 mb-3;
}

:deep(.article-content h6) {
  @apply text-base font-bold text-gray-900 mt-4 mb-2;
}

:deep(.article-content p) {
  @apply mb-6 text-lg leading-relaxed;
}

:deep(.article-content ul) {
  @apply list-disc list-inside mb-6 space-y-2;
}

:deep(.article-content ol) {
  @apply list-decimal list-inside mb-6 space-y-2;
}

:deep(.article-content li) {
  @apply text-lg;
}

:deep(.article-content a) {
  @apply text-primary hover:text-primary-dark underline transition-colors;
}

:deep(.article-content blockquote) {
  @apply border-l-4 border-primary pl-6 italic my-8 text-gray-600;
}

:deep(.article-content strong) {
  @apply font-bold text-gray-900;
}

:deep(.article-content code) {
  @apply bg-gray-100 px-2 py-1 rounded text-sm font-mono;
}

:deep(.article-content img) {
  @apply rounded-lg shadow-md my-8;
}

/* Background hero sama dengan insights dummy */
.bg-insights-hero {
  background-image: url('~/assets/img/bgtitle.avif');
}
</style>
