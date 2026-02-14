<template>
  <div>
    <!-- Hero Section with Background Image -->
    <section class="relative text-white py-32 bg-insights-hero bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-4xl mx-auto">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            {{ $t('insights.hero.title') }}
          </h1>
          <p class="text-xl md:text-2xl text-gray-100 mb-8">
            {{ $t('insights.hero.subtitle') }}
          </p>
          <button 
            @click="scrollToContent"
            class="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            {{ $t('insights.hero.cta') }}
          </button>
        </div>
      </div>
    </section>

    <!-- Blog Cards Section -->
    <section id="blog-content" class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Loading State -->
        <div v-if="pending" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p class="mt-4 text-gray-600">Loading insights...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="text-center py-12">
          <p class="text-red-600">Error loading insights: {{ error.message }}</p>
        </div>

        <!-- Blog Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <!-- Blog Card -->
          <div 
            v-for="post in posts" 
            :key="post.id"
            class="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <NuxtLink :to="`/insights/blog/${post.slug}`">
              <img 
                :src="getCoverImage(post)" 
                :alt="post.title" 
                class="w-full h-48 object-contain bg-gray-100"
              >
            </NuxtLink>
            <div class="p-6">
              <div class="flex items-center gap-2 mb-3">
                <span class="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                  {{ post.category?.name || 'Uncategorized' }}
                </span>
                <span class="text-gray-500 text-sm">
                  {{ formatDate(post.publishDate) }}
                </span>
              </div>
              <NuxtLink :to="`/insights/blog/${post.slug}`">
                <h3 class="text-xl font-bold text-gray-900 mb-3 hover:text-primary transition">
                  {{ post.title }}
                </h3>
              </NuxtLink>
              <p class="text-gray-600 mb-4">
                {{ truncateExcerpt(post.excerpt, 120) }}
              </p>
              <NuxtLink 
                :to="`/insights/blog/${post.slug}`" 
                class="text-primary font-semibold hover:underline inline-flex items-center gap-1"
              >
                Read More →
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="!pending && !error && (!posts || posts.length === 0)" class="text-center py-12">
          <p class="text-gray-600">No insights available yet.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()
const config = useRuntimeConfig()

// Fetch posts from CMS
const { data: posts, pending, error } = await useFetch(`${config.public.cmsUrl}/api/posts`, {
  query: {
    where: {
      status: {
        equals: 'published'
      }
    },
    sort: '-publishDate',
    limit: 100
  },
  transform: (response) => response.docs || [],
  default: () => []
})

// Format date helper
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

// Truncate excerpt
const truncateExcerpt = (text, maxLength = 150) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

// Get cover image URL
const getCoverImage = (post) => {
  if (!post || !post.coverImage) {
    return '/img/insight/b1.avif'
  }
  
  // If coverImage is an object with url property
  if (typeof post.coverImage === 'object' && post.coverImage.url) {
    const url = post.coverImage.url
    // If URL already complete, return as is
    if (url.startsWith('http')) return url
    // If URL starts with /, just prepend cmsUrl
    return `${config.public.cmsUrl}${url.startsWith('/') ? url : '/' + url}`
  }
  
  // If coverImage is just a string (direct URL)
  if (typeof post.coverImage === 'string') {
    const url = post.coverImage
    if (url.startsWith('http')) return url
    return `${config.public.cmsUrl}${url.startsWith('/') ? url : '/' + url}`
  }
  
  // Fallback image
  return '/img/insight/b1.avif'
}

const scrollToContent = () => {
  const element = document.getElementById('blog-content')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

useHead({
  title: t('seo.insights.title'),
  meta: [
    { 
      name: 'description', 
      content: t('seo.insights.description')
    },
    {
      name: 'keywords',
      content: t('seo.defaultKeywords')
    }
  ]
})
</script>

<style scoped>
.bg-insights-hero {
  background-image: url('~/assets/img/insight/b1.avif');
}
</style>
