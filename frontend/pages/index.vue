<template>
  <div>
    <!-- Hero Section -->
    <section class="relative text-white py-32 bg-hero bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            {{ $t('homepage.hero.title') }}
          </h1>
          <p class="text-xl md:text-2xl mb-10 text-gray-100 max-w-3xl mx-auto">
            {{ $t('homepage.hero.subtitle') }}
          </p>
          <div class="flex justify-center">
            <NuxtLink :to="localePath('/services')" class="bg-accent hover:bg-accent-light text-white px-10 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl">
              {{ $t('homepage.hero.cta') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Core Service Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-4xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {{ $t('homepage.coreService.title') }}
          </h2>
          <p class="text-lg text-gray-600 leading-relaxed">
            {{ $t('homepage.coreService.description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Why Us Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          {{ $t('homepage.whyUs.title') }}
        </h2>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Image -->
          <div class="order-2 lg:order-1">
            <img src="~/assets/img/whyus.avif" alt="Why Us" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          
          <!-- Text Content -->
          <div class="order-1 lg:order-2">
            <p class="text-lg text-gray-700 leading-relaxed">
              {{ $t('homepage.whyUs.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Advisory Services Overview -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('homepage.advisoryServices.title').split(' ')[0] }} <span class="text-gradient">{{ $t('homepage.advisoryServices.title').split(' ').slice(1,-1).join(' ') }}</span> {{ $t('homepage.advisoryServices.title').split(' ').slice(-1)[0] }}
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ $t('homepage.advisoryServices.subtitle') }}
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <img src="~/assets/img/ASO.avif" alt="Advisory Services" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          <div class="space-y-8">
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.advisoryServices.crossBorder.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.advisoryServices.crossBorder.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.advisoryServices.matchmaking.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.advisoryServices.matchmaking.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.advisoryServices.ma.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.advisoryServices.ma.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.advisoryServices.pe.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.advisoryServices.pe.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.advisoryServices.exit.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.advisoryServices.exit.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Business Matchmaking -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('homepage.businessMatchmaking.title').split(' ')[0] }} <span class="text-gradient">{{ $t('homepage.businessMatchmaking.title').split(' ').slice(1).join(' ') }}</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ $t('homepage.businessMatchmaking.subtitle') }}
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <img src="~/assets/img/BM.avif" alt="Business Matchmaking" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          <div class="space-y-8">
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.businessMatchmaking.valueMax.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.businessMatchmaking.valueMax.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.businessMatchmaking.personalized.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.businessMatchmaking.personalized.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('homepage.businessMatchmaking.crossBorder.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('homepage.businessMatchmaking.crossBorder.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="gradient-bg text-white py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          {{ $t('homepage.cta.title') }}
        </h2>
        <p class="text-xl mb-8 text-gray-200">
          {{ $t('homepage.cta.subtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink :to="localePath('/contact')" class="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200">
            {{ $t('homepage.cta.button') }}
          </NuxtLink>
          <NuxtLink :to="localePath('/about')" class="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-200">
            {{ $t('about') }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Head configuration for this page
useHead({
  title: 'Home - Expert Capital Advisory',
  meta: [
    { name: 'description', content: 'Expert capital advisory for strategic growth. Specialized in M&A, private equity, and cross-border investments.' }
  ]
})

const recentPosts = ref([])

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

// Future: Fetch recent posts when backend API is ready
// onMounted(async () => {
//   try {
//     const { data } = await $fetch('/api/posts/recent')
//     recentPosts.value = data
//   } catch (error) {
//     console.error('Error fetching recent posts:', error)
//   }
// })

// SEO Setup
const { t } = useI18n()
const localePath = useLocalePath()

useHead({
  title: t('seo.home.title'),
  meta: [
    { name: 'description', content: t('seo.home.description') },
    { name: 'keywords', content: t('seo.defaultKeywords') }
  ]
})
</script>

<style scoped>
.bg-hero {
  background-image: url('~/assets/img/bgtitle.avif');
}
</style>