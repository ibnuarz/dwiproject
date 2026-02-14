<script setup>
const props = defineProps({
  content: {
    type: Array,
    required: true
  }
})

const config = useRuntimeConfig()
const cmsUrl = config.public.cmsUrl || 'http://localhost:3001'

// Get image URL from media upload
const getImageUrl = (node) => {
  // Check for direct URL
  if (node.value?.url) {
    const url = node.value.url
    return url.startsWith('http') ? url : `${cmsUrl}${url}`
  }
  // Check for nested image/media
  if (node.value?.image?.url) {
    const url = node.value.image.url
    return url.startsWith('http') ? url : `${cmsUrl}${url}`
  }
  // Check for relationTo media
  if (node.relationTo === 'media' && node.value) {
    if (typeof node.value === 'string') {
      return `${cmsUrl}/api/media/${node.value}`
    }
    if (node.value.url) {
      const url = node.value.url
      return url.startsWith('http') ? url : `${cmsUrl}${url}`
    }
  }
  return ''
}

// Convert Slate JSON to HTML
const renderNode = (node) => {
  if (!node) return ''
  
  // Handle text nodes
  if (node.text !== undefined) {
    let text = node.text
    
    // Apply text formatting
    if (node.bold) text = `<strong>${text}</strong>`
    if (node.italic) text = `<em>${text}</em>`
    if (node.underline) text = `<u>${text}</u>`
    if (node.strikethrough) text = `<del>${text}</del>`
    if (node.code) text = `<code class="bg-gray-100 px-1 rounded">${text}</code>`
    
    return text
  }
  
  // Handle element nodes
  const children = node.children ? node.children.map(renderNode).join('') : ''
  
  switch (node.type) {
    case 'h1':
      return `<h1 class="text-3xl font-bold mt-8 mb-4">${children}</h1>`
    case 'h2':
      return `<h2 class="text-2xl font-bold mt-6 mb-3">${children}</h2>`
    case 'h3':
      return `<h3 class="text-xl font-bold mt-5 mb-2">${children}</h3>`
    case 'h4':
      return `<h4 class="text-lg font-bold mt-4 mb-2">${children}</h4>`
    case 'h5':
      return `<h5 class="text-base font-bold mt-3 mb-1">${children}</h5>`
    case 'h6':
      return `<h6 class="text-sm font-bold mt-3 mb-1">${children}</h6>`
    case 'blockquote':
      return `<blockquote class="border-l-4 border-primary pl-4 italic my-4">${children}</blockquote>`
    case 'ul':
      return `<ul class="list-disc pl-6 my-4">${children}</ul>`
    case 'ol':
      return `<ol class="list-decimal pl-6 my-4">${children}</ol>`
    case 'li':
      return `<li class="mb-1">${children}</li>`
    case 'link':
      const href = node.url || '#'
      const target = node.newTab ? 'target="_blank"' : ''
      const rel = node.newTab ? 'rel="noopener noreferrer"' : ''
      return `<a href="${href}" ${target} ${rel} class="text-primary hover:text-primary-dark underline">${children}</a>`
    case 'upload':
      const imgUrl = getImageUrl(node)
      const caption = node.value?.caption || node.fields?.caption || ''
      if (imgUrl) {
        return `<figure class="my-6">
          <img src="${imgUrl}" alt="${caption}" class="w-full rounded-lg shadow-md" loading="lazy" />
          ${caption ? `<figcaption class="text-center text-gray-500 text-sm mt-2">${caption}</figcaption>` : ''}
        </figure>`
      }
      return ''
    default:
      // Default to paragraph for unrecognized types
      if (children.trim()) {
        return `<p class="mb-4">${children}</p>`
      }
      return ''
  }
}

const htmlContent = computed(() => {
  if (!props.content || !Array.isArray(props.content)) return ''
  return props.content.map(renderNode).join('')
})
</script>

<template>
  <div class="prose prose-lg max-w-none" v-html="htmlContent"></div>
</template>
