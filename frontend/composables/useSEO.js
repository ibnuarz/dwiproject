export const useSEO = (options = {}) => {
  const { t, locale } = useI18n()
  const route = useRoute()
  const config = useRuntimeConfig()

  const baseUrl = config.public.baseUrl || 'https://dwiantocapital.com'
  
  const defaultTitle = t('seo.defaultTitle')
  const defaultDescription = t('seo.defaultDescription')
  const defaultKeywords = t('seo.defaultKeywords')
  const siteName = 'Dwianto Capital Advisory'

  const {
    title = defaultTitle,
    description = defaultDescription,
    keywords = defaultKeywords,
    image = '/images/og-image.jpg',
    type = 'website',
    noIndex = false,
    canonical = null
  } = options

  const fullTitle = title === defaultTitle ? title : `${title} - ${siteName}`
  const currentUrl = `${baseUrl}${route.fullPath}`
  const canonicalUrl = canonical || currentUrl

  // Generate hreflang links
  const hreflangLinks = [
    { rel: 'alternate', hreflang: 'id', href: `${baseUrl}/id${route.path}` },
    { rel: 'alternate', hreflang: 'zh', href: `${baseUrl}/zh${route.path}` },
    { rel: 'alternate', hreflang: 'ar', href: `${baseUrl}/ar${route.path}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${baseUrl}${route.path}` }
  ]

  useHead({
    title: fullTitle,
    htmlAttrs: {
      lang: locale.value
    },
    meta: [
      // Basic Meta Tags
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'author', content: siteName },
      { name: 'robots', content: noIndex ? 'noindex, nofollow' : 'index, follow' },
      
      // Open Graph
      { property: 'og:site_name', content: siteName },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: currentUrl },
      { property: 'og:image', content: `${baseUrl}${image}` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: locale.value === 'id' ? 'id_ID' : locale.value === 'zh' ? 'zh_CN' : 'ar_SA' },
      
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@dwiantocapital' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: `${baseUrl}${image}` },
      
      // Additional SEO
      { name: 'theme-color', content: '#16344E' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'canonical', href: canonicalUrl },
      ...hreflangLinks,
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
    ]
  })

  // Structured Data (JSON-LD)
  useHead({
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteName,
          url: baseUrl,
          logo: `${baseUrl}/logo.png`,
          description: description,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Jakarta',
            addressCountry: 'ID'
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+62-21-1234-5678',
            contactType: 'Customer Service',
            email: 'contact@dwiantocapital.com',
            availableLanguage: ['Indonesian', 'English', 'Chinese', 'Arabic']
          },
          sameAs: [
            'https://www.linkedin.com/company/dwiantocapital',
            'https://twitter.com/dwiantocapital'
          ]
        })
      }
    ]
  })
}
