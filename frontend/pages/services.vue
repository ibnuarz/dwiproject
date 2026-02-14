<template>
  <div>
    <!-- Hero Section with Background Image -->
    <section class="relative text-white py-32 bg-service-hero bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-4xl mx-auto">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            {{ $t('services.hero.title') }}
          </h1>
          <p class="text-xl md:text-2xl text-gray-100">
            {{ $t('services.hero.subtitle') }}
          </p>
        </div>
      </div>
    </section>

    <!-- M&A Services Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <!-- Image -->
          <div>
            <img src="~/assets/img/service/s1.avif" alt="Mergers & Acquisitions" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          
          <!-- Content -->
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {{ $t('services.ma.title') }}
            </h2>
            <p class="text-xl text-gray-600 mb-8">
              {{ $t('services.ma.subtitle') }}
            </p>
            
            <div class="space-y-6">
              <!-- Target Screening -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.ma.targetScreening.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.ma.targetScreening.description') }}
                </p>
              </div>
              
              <!-- Due Diligence -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.ma.dueDiligence.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.ma.dueDiligence.description') }}
                </p>
              </div>
              
              <!-- Valuation Advisory -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.ma.valuation.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.ma.valuation.description') }}
                </p>
              </div>
              
              <!-- Deal Structuring -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.ma.dealStructuring.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.ma.dealStructuring.description') }}
                </p>
              </div>
              
              <!-- Transaction Execution -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.ma.execution.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.ma.execution.description') }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Private Equity Advisory Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <!-- Content -->
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {{ $t('services.pe.title') }}
            </h2>
            <p class="text-xl text-gray-600 mb-8">
              {{ $t('services.pe.subtitle') }}
            </p>
            
            <div class="space-y-6">
              <!-- Portfolio Oversight -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.pe.portfolio.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.pe.portfolio.description') }}
                </p>
              </div>
              
              <!-- Exit Strategy -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.pe.exitStrategy.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.pe.exitStrategy.description') }}
                </p>
              </div>
              
              <!-- Capital Structuring -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.pe.capitalStructuring.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.pe.capitalStructuring.description') }}
                </p>
              </div>
              
              <!-- Deal Origination -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.pe.dealOrigination.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.pe.dealOrigination.description') }}
                </p>
              </div>
              
              <!-- Risk Management -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.pe.riskManagement.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.pe.riskManagement.description') }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Image -->
          <div>
            <img src="~/assets/img/service/s2.avif" alt="Private Equity Advisory" class="rounded-lg shadow-lg w-full h-auto">
          </div>
        </div>
      </div>
    </section>

    <!-- Cross-Border Investments Section -->
    <section class="relative py-20 bg-service-crossborder bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
            {{ $t('services.crossBorder.title') }}
          </h2>
          <p class="text-xl text-gray-100 max-w-3xl mx-auto">
            {{ $t('services.crossBorder.subtitle') }}
          </p>
        </div>

        <!-- Three Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1: Market Entry Strategy -->
          <div class="bg-white rounded-lg overflow-hidden shadow-lg">
            <img src="~/assets/img/service/s3.avif" alt="Market Entry Strategy" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ $t('services.crossBorder.marketEntry.title') }}
              </h3>
              <p class="text-gray-600">
                {{ $t('services.crossBorder.marketEntry.description') }}
              </p>
            </div>
          </div>

          <!-- Card 2: Regulatory Compliance -->
          <div class="bg-white rounded-lg overflow-hidden shadow-lg">
            <img src="~/assets/img/service/s4.avif" alt="Regulatory Compliance" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ $t('services.crossBorder.regulatory.title') }}
              </h3>
              <p class="text-gray-600">
                {{ $t('services.crossBorder.regulatory.description') }}
              </p>
            </div>
          </div>

          <!-- Card 3: Local Partnership -->
          <div class="bg-white rounded-lg overflow-hidden shadow-lg">
            <img src="~/assets/img/service/s5.avif" alt="Local Partnership Facilitation" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ $t('services.crossBorder.partnership.title') }}
              </h3>
              <p class="text-gray-600">
                {{ $t('services.crossBorder.partnership.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Business Matchmaking Services Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Image -->
          <div>
            <img src="~/assets/img/service/s6.avif" alt="Business Matchmaking Services" class="rounded-lg shadow-lg w-full h-auto">
          </div>
          
          <!-- Content -->
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {{ $t('services.matchmaking.title') }}
            </h2>
            <p class="text-xl text-gray-600 mb-8">
              {{ $t('services.matchmaking.subtitle') }}
            </p>
            
            <div class="space-y-6">
              <!-- Cross-Border Growth -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.matchmaking.crossBorder.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.matchmaking.crossBorder.description') }}
                </p>
              </div>
              
              <!-- Value Maximization -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.matchmaking.valueMax.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.matchmaking.valueMax.description') }}
                </p>
              </div>
              
              <!-- Personalized Matchmaking -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.matchmaking.personalized.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.matchmaking.personalized.description') }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Exit Strategy Planning Section -->
    <section class="relative py-20 bg-service-exit bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
            {{ $t('services.exitStrategy.title') }}
          </h2>
          <p class="text-xl text-gray-100 max-w-3xl mx-auto">
            {{ $t('services.exitStrategy.subtitle') }}
          </p>
        </div>

        <!-- Three Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Card 1: Valuation Maximization -->
          <div class="bg-white rounded-lg overflow-hidden shadow-lg">
            <img src="~/assets/img/service/s7.avif" alt="Valuation Maximization" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ $t('services.exitStrategy.valuation.title') }}
              </h3>
              <p class="text-gray-600">
                {{ $t('services.exitStrategy.valuation.description') }}
              </p>
            </div>
          </div>

          <!-- Card 2: Transaction Structuring -->
          <div class="bg-white rounded-lg overflow-hidden shadow-lg">
            <img src="~/assets/img/service/s8.avif" alt="Transaction Structuring" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ $t('services.exitStrategy.structuring.title') }}
              </h3>
              <p class="text-gray-600">
                {{ $t('services.exitStrategy.structuring.description') }}
              </p>
            </div>
          </div>

          <!-- Card 3: Seamless Handover -->
          <div class="bg-white rounded-lg overflow-hidden shadow-lg">
            <img src="~/assets/img/service/s9.avif" alt="Seamless Handover" class="w-full h-48 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ $t('services.exitStrategy.handover.title') }}
              </h3>
              <p class="text-gray-600">
                {{ $t('services.exitStrategy.handover.description') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Integrated Advantage Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {{ $t('services.advantage.title') }}
            </h2>
            <p class="text-xl text-gray-600 mb-8">
              {{ $t('services.advantage.subtitle') }}
            </p>
            
            <div class="space-y-6">
              <!-- Maximized Value -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.advantage.maximizedValue.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.advantage.maximizedValue.description') }}
                </p>
              </div>
              
              <!-- Unified Strategy -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.advantage.unifiedStrategy.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.advantage.unifiedStrategy.description') }}
                </p>
              </div>
              
              <!-- Tailored Execution -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  {{ $t('services.advantage.tailoredExecution.title') }}
                </h3>
                <p class="text-gray-600">
                  {{ $t('services.advantage.tailoredExecution.description') }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Image -->
          <div>
            <img src="~/assets/img/service/s10.avif" alt="Our Integrated Advantage" class="rounded-lg shadow-lg w-full h-auto">
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section with Background -->
    <section class="relative text-white py-20 bg-service-testimonials bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Testimonial 1 -->
          <div class="text-center">
            <div class="flex justify-center mb-4">
              <span class="text-yellow-400 text-3xl">★★★★★</span>
            </div>
            <p class="text-xl md:text-2xl text-gray-100">
              {{ $t('services.testimonials.testimonial1') }}
            </p>
          </div>

          <!-- Testimonial 2 -->
          <div class="text-center">
            <div class="flex justify-center mb-4">
              <span class="text-yellow-400 text-3xl">★★★★★</span>
            </div>
            <p class="text-xl md:text-2xl text-gray-100">
              {{ $t('services.testimonials.testimonial2') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()
useHead({
  title: t('seo.services.title'),
  meta: [
    { 
      name: 'description', 
      content: t('seo.services.description')
    },
    {
      name: 'keywords',
      content: t('seo.defaultKeywords')
    }
  ]
})
</script>

<style scoped>
.bg-service-hero {
  background-image: url('~/assets/img/service/b1.avif');
}

.bg-service-crossborder {
  background-image: url('~/assets/img/service/b2.avif');
}

.bg-service-exit {
  background-image: url('~/assets/img/service/b3.avif');
}

.bg-service-testimonials {
  background-image: url('~/assets/img/service/b4.avif');
}
</style>
