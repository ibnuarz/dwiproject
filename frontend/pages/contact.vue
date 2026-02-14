<template>
  <div>
    <!-- Hero Section -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {{ $t('contact.form.title') }}
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
          {{ $t('contact.form.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Contact Form Section with Background -->
    <section class="relative py-20 bg-contact-form bg-cover bg-center bg-fixed">
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/20"></div>
      
      <!-- Content -->
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-lg shadow-xl p-8 md:p-12">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <!-- First Name -->
            <div>
              <label for="firstName" class="block text-sm font-semibold text-gray-700 mb-2">
                {{ $t('contact.form.firstName') }}
              </label>
              <input
                type="text"
                id="firstName"
                v-model="formData.firstName"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                :placeholder="$t('contact.form.firstName')"
              >
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">
                {{ $t('contact.form.email') }}
              </label>
              <input
                type="email"
                id="email"
                v-model="formData.email"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                :placeholder="$t('contact.form.email')"
              >
            </div>

            <!-- Message -->
            <div>
              <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">
                {{ $t('contact.form.message') }}
              </label>
              <textarea
                id="message"
                v-model="formData.message"
                required
                rows="6"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                :placeholder="$t('contact.form.message')"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              class="w-full bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200"
            >
              {{ $t('contact.form.button') }}
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- Location Section -->
    <section class="py-20" style="background-color: #F9FAFB;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Location Info -->
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {{ $t('contact.location.title') }}
            </h2>
            <p class="text-lg text-gray-600 mb-8">
              {{ $t('contact.location.description') }}
            </p>

            <div class="space-y-6">
              <!-- City -->
              <div class="flex items-start">
                <svg class="w-6 h-6 text-primary mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <h3 class="text-xl font-bold text-gray-900 mb-1">
                    {{ $t('contact.location.city') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('contact.location.address') }}
                  </p>
                </div>
              </div>

              <!-- Hours -->
              <div class="flex items-start">
                <svg class="w-6 h-6 text-primary mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 class="text-xl font-bold text-gray-900 mb-1">
                    {{ $t('contact.location.hoursTitle') }}
                  </h3>
                  <p class="text-gray-600">
                    {{ $t('contact.location.hours') }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Google Maps -->
          <div class="h-96 lg:h-full rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2163474557973!2d106.83082757499008!3d-6.233688393766447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf2c49100c44!2sMenara%20Prima!5e0!3m2!1sen!2sid!4v1706774400000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()

const formData = ref({
  firstName: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  // Handle form submission here
  console.log('Form submitted:', formData.value)
  // You can add API call or email service integration here
  alert('Thank you for contacting us! We will get back to you soon.')
  
  // Reset form
  formData.value = {
    firstName: '',
    email: '',
    message: ''
  }
}

useHead({
  title: t('seo.contact.title'),
  meta: [
    { 
      name: 'description', 
      content: t('seo.contact.description')
    },
    {
      name: 'keywords',
      content: t('seo.defaultKeywords')
    }
  ]
})
</script>

<style scoped>
.bg-contact-form {
  background-image: url('~/assets/img/bgcontactus.webp');
}
</style>