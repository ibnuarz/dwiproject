<template>
  <div>
    <!-- Hero Section with Background Image -->
    <section class="relative text-white py-32 bg-about-hero bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">
            {{ $t('about.hero.title') }}
          </h1>
          <p class="text-2xl mb-6">
            {{ $t('about.hero.subtitle1') }}
          </p>
          <p class="text-lg text-gray-100 mb-8">
            {{ $t('about.hero.subtitle2') }}
          </p>
          <div class="flex flex-col items-center gap-4">
            <NuxtLink :to="localePath('/contact')" class="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200">
              {{ $t('about.hero.cta') }}
            </NuxtLink>
            <div class="flex items-center gap-2">
              <span class="text-yellow-400 text-2xl">★★★★★</span>
            </div>
            <p class="text-lg">
              {{ $t('about.hero.trusted') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Mission & <span class="text-gradient">Vision</span>
          </h2>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src="~/assets/img/ns.avif" alt="Mission & Vision" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          <div>
            <p class="text-lg text-gray-600 mb-6">
              {{ $t('about.mission.text1') }}
            </p>
            <p class="text-lg text-gray-600">
              {{ $t('about.mission.text2') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Approach Section -->
    <section style="background-color: #F9FAFB;" class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span class="text-gradient">Approach</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ $t('about.approach.subtitle') }}
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div class="space-y-8">
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.approach.measurable.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.approach.measurable.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.approach.unified.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.approach.unified.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.approach.tailored.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.approach.tailored.description') }}
              </p>
            </div>
          </div>
          <div>
            <img src="~/assets/img/Our Approach.avif" alt="Our Approach" class="rounded-lg shadow-lg w-full h-auto">
          </div>
        </div>
      </div>
    </section>

    <!-- Our Expertise Section -->
    <section style="background-color: #F9FAFB;" class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span class="text-gradient">Expertise</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ $t('about.expertise.subtitle') }}
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <img src="~/assets/img/Our Expertise.avif" alt="Our Expertise" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          <div class="space-y-8">
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.expertise.ma.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.expertise.ma.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.expertise.pe.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.expertise.pe.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.expertise.crossBorder.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.expertise.crossBorder.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.expertise.matchmaking.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.expertise.matchmaking.description') }}
              </p>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ $t('about.expertise.exit.title') }}</h3>
              <p class="text-gray-600">
                {{ $t('about.expertise.exit.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Meet Our Founder Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ $t('about.founder.title') }} <span class="text-gradient">Founder</span>
          </h2>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src="~/assets/img/founder.avif" alt="Ijlal Falih Dwianto" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          <div>
            <h3 class="text-3xl font-bold text-gray-900 mb-2">{{ $t('about.founder.name') }}</h3>
            <p class="text-xl text-accent font-semibold mb-6">{{ $t('about.founder.role') }}</p>
            <p class="text-lg text-gray-600 mb-6">
              {{ $t('about.founder.bio1') }}
            </p>
            <p class="text-lg text-gray-600 mb-8">
              {{ $t('about.founder.bio2') }}
            </p>
            <NuxtLink :to="localePath('/contact')" class="bg-primary hover:bg-primary-light text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200 inline-block">
              {{ $t('about.founder.cta') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section with Background Image -->
    <section class="relative text-white py-32 bg-about-cta bg-cover bg-center bg-fixed">
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">
          {{ $t('about.cta.title') }}
        </h2>
        <p class="text-xl mb-8 text-gray-200">
          {{ $t('about.cta.subtitle') }}
        </p>
        <div class="flex flex-col items-center gap-4">
          <NuxtLink :to="localePath('/contact')" class="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors duration-200">
            {{ $t('about.cta.button') }}
          </NuxtLink>
          <div class="flex items-center gap-2">
            <span class="text-yellow-400 text-2xl">★★★★★</span>
          </div>
          <span class="text-base">{{ $t('about.cta.trusted') }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()
const localePath = useLocalePath()

useHead({
  title: t('seo.about.title'),
  meta: [
    { 
      name: 'description', 
      content: t('seo.about.description')
    },
    {
      name: 'keywords',
      content: t('seo.defaultKeywords')
    }
  ]
})
</script>

<style scoped>
.bg-about-hero {
  background-image: url('~/assets/img/aboutustitle.avif');
}

.bg-about-cta {
  background-image: url('~/assets/img/12.avif');
}
</style>