<template>
  <nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink :to="localePath('/')" class="flex-shrink-0 flex items-center">
            <img src="~/assets/img/navbaricon.avif" alt="Dwianto Capital" class="h-14 w-auto">
          </NuxtLink>
        </div>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <NuxtLink 
            :to="localePath('/')" 
            class="text-gray-700 hover:text-primary transition-colors duration-200"
            :class="{ 'text-primary font-semibold': $route.path === '/' || $route.path === '/zh' || $route.path === '/ar' }"
          >
            {{ $t('nav.home') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/about')" 
            class="text-gray-700 hover:text-primary transition-colors duration-200"
            :class="{ 'text-primary font-semibold': $route.path.includes('/about') }"
          >
            {{ $t('nav.about') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/services')" 
            class="text-gray-700 hover:text-primary transition-colors duration-200"
            :class="{ 'text-primary font-semibold': $route.path.includes('/services') }"
          >
            {{ $t('nav.services') }}
          </NuxtLink>
          <NuxtLink 
            :to="localePath('/insights')"
            class="text-gray-700 hover:text-primary transition-colors duration-200"
            :class="{ 'text-primary font-semibold': $route.path.includes('/insights') }"
          >
            {{ $t('nav.insights') }}
          </NuxtLink>

          <!-- Language Switcher -->
          <div class="relative">
            <button
              @click="toggleLanguageMenu"
              class="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors duration-200 px-3 py-2 border border-gray-300 rounded-md"
              aria-label="Change language"
            >
              <img :src="getCurrentFlagImage()" :alt="locale" class="w-6 h-4 object-cover rounded" />
              <span class="uppercase text-sm font-semibold">{{ locale }}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div v-show="isLanguageMenuOpen" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
              <button
                v-for="loc in availableLocales"
                :key="loc.code"
                @click="switchLanguage(loc.code)"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200 flex items-center gap-3"
                :class="{ 'bg-gray-100 font-semibold': locale === loc.code }"
              >
                <img :src="getFlagImage(loc.code)" :alt="loc.code" class="w-6 h-4 object-cover rounded" />
                <span>{{ loc.name }}</span>
              </button>
            </div>
          </div>

          <NuxtLink 
            :to="localePath('/contact')" 
            class="bg-accent hover:bg-accent-light text-white px-6 py-2 rounded-md transition-colors duration-200"
            :class="{ 'bg-accent-light': $route.path.includes('/contact') }"
          >
            {{ $t('nav.contact') }}
          </NuxtLink>
        </div>
        
        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button 
            type="button" 
            class="mobile-menu-button text-gray-700 hover:text-primary focus:outline-none focus:text-primary"
            aria-label="Toggle mobile menu"
            @click="toggleMobileMenu"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Mobile Navigation -->
    <div 
      v-show="isMobileMenuOpen" 
      class="md:hidden mobile-menu"
      :class="{ 'hidden': !isMobileMenuOpen }"
    >
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
        <NuxtLink 
          :to="localePath('/')" 
          class="block px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-200"
          :class="{ 'text-primary font-semibold': $route.path === '/' || $route.path === '/zh' || $route.path === '/ar' }"
          @click="closeMobileMenu"
        >
          {{ $t('nav.home') }}
        </NuxtLink>
        <NuxtLink 
          :to="localePath('/about')" 
          class="block px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-200"
          :class="{ 'text-primary font-semibold': $route.path.includes('/about') }"
          @click="closeMobileMenu"
        >
          {{ $t('nav.about') }}
        </NuxtLink>
        <NuxtLink 
          :to="localePath('/services')" 
          class="block px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-200"
          :class="{ 'text-primary font-semibold': $route.path.includes('/services') }"
          @click="closeMobileMenu"
        >
          {{ $t('nav.services') }}
        </NuxtLink>
        <NuxtLink 
          :to="localePath('/insights')" 
          class="block px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-200"
          :class="{ 'text-primary font-semibold': $route.path.includes('/insights') }"
          @click="closeMobileMenu"
        >
          {{ $t('nav.insights') }}
        </NuxtLink>
        <NuxtLink 
          :to="localePath('/contact')" 
          class="block px-3 py-2 text-gray-700 hover:text-primary transition-colors duration-200"
          :class="{ 'text-primary font-semibold': $route.path.includes('/contact') }"
          @click="closeMobileMenu"
        >
          {{ $t('nav.contact') }}
        </NuxtLink>

        <!-- Mobile Language Switcher -->
        <div class="border-t border-gray-200 pt-2 mt-2">
          <div class="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Language / 语言 / لغة</div>
          <button
            v-for="loc in locales"
            :key="loc.code"
            @click="switchLanguage(loc.code)"
            class="flex items-center gap-3 w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            :class="{ 'bg-gray-100 font-semibold text-primary': locale === loc.code }"
          >
            <img :src="getFlagImage(loc.code)" :alt="loc.name" class="w-6 h-4 object-cover rounded" />
            <span>{{ loc.name }}</span>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const { locale, locales, setLocale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
const route = useRoute()

const isMobileMenuOpen = ref(false)
const isLanguageMenuOpen = ref(false)

const availableLocales = computed(() => {
  return locales.value.filter(loc => loc.code !== locale.value)
})

const getFlagImage = (code) => {
  const flags = {
    'en': 'https://flagcdn.com/w40/us.png',
    'zh': 'https://flagcdn.com/w40/cn.png',
    'ar': 'https://flagcdn.com/w40/sa.png'
  }
  return flags[code] || 'https://flagcdn.com/w40/un.png'
}

const getCurrentFlagImage = () => {
  return getFlagImage(locale.value)
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  isLanguageMenuOpen.value = false
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const toggleLanguageMenu = () => {
  isLanguageMenuOpen.value = !isLanguageMenuOpen.value
}

const switchLanguage = async (code) => {
  await setLocale(code)
  await navigateTo(switchLocalePath(code))
  isLanguageMenuOpen.value = false
  closeMobileMenu()
}

// Close mobile menu when clicking outside
const handleClickOutside = (event) => {
  const menu = document.querySelector('.mobile-menu')
  const button = document.querySelector('.mobile-menu-button')
  const langMenu = document.querySelector('.language-menu')
  
  if (menu && button && !menu.contains(event.target) && !button.contains(event.target)) {
    closeMobileMenu()
  }
  
  if (langMenu && !langMenu.contains(event.target)) {
    isLanguageMenuOpen.value = false
  }
}

// Smooth scrolling for anchor links
const setupSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    })
  })
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  setupSmoothScroll()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* Ensure emoji flags are displayed properly */
button span {
  font-family: "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", sans-serif;
}
</style>