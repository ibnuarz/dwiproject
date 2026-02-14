<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Navigation -->
    <NavBar />
    
    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue'
import Footer from '@/components/Footer.vue'

// Head configuration untuk Nuxt
const route = useRoute()

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Dwianto Capital Advisory` : 'Dwianto Capital Advisory'
  },
  htmlAttrs: {
    lang: 'en'
  },
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
    { 
      name: 'description', 
      content: 'Expert capital advisory services including M&A, private equity, and investment advisory.' 
    },
    { 
      name: 'keywords', 
      content: 'capital advisory, M&A, mergers acquisitions, private equity, investment advisory, business consulting' 
    },
    { name: 'author', content: 'Dwianto Capital Advisory' },
    
    // Open Graph
    { 
      property: 'og:title', 
      content: 'Dwianto Capital Advisory' 
    },
    { 
      property: 'og:description', 
      content: 'Expert capital advisory services including M&A, private equity, and investment advisory.' 
    },
    { property: 'og:type', content: 'website' },
    { 
      property: 'og:url', 
      content: `https://dwiantocapital.com${route.path}` 
    },
    
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { 
      name: 'twitter:title', 
      content: 'Dwianto Capital Advisory' 
    },
    { 
      name: 'twitter:description', 
      content: 'Expert capital advisory services including M&A, private equity, and investment advisory.' 
    }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})
</script>

<style>
/* Global Styles */
.gradient-bg {
  background: linear-gradient(135deg, #16344E 0%, #2A4A66 100%);
}

.text-gradient {
  background: linear-gradient(135deg, #C9A955 0%, #D4B866 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>