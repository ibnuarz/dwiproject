import { CollectionConfig } from 'payload/types'
import { slateEditor } from '@payloadcms/richtext-slate'

const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'publishedAt'],
    description: 'Blog posts and articles',
    livePreview: {
      url: ({ data }) => {
        const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000'
        if (data.status === 'published' && data.slug) {
          return `${baseUrl}/insights/blog/${data.slug}`
        }
        return null
      },
    },
    preview: (doc) => {
      const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000'
      if (doc.status === 'published' && doc.slug) {
        return `${baseUrl}/insights/blog/${doc.slug}`
      }
      return null
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        // Auto-generate slug only if not manually set
        if (data?.title && !data?.slug) {
          data.slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title (akan jadi H1 & Meta Title)',
      admin: {
        description: 'Judul artikel - otomatis jadi H1 di halaman dan Meta Title untuk SEO',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      label: 'URL Slug',
      admin: {
        position: 'sidebar',
        description: 'Kosongkan untuk auto-generate dari title, atau isi manual untuk custom URL',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      label: 'Excerpt (akan jadi Meta Description)',
      admin: {
        description: 'Ringkasan artikel - otomatis jadi Meta Description untuk SEO',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Cover Image',
      admin: {
        description: 'Main image for article preview (1920x1080 recommended)',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Content',
      admin: {
        description: 'Konten artikel - sorot text lalu klik icon link untuk embed URL',
      },
      editor: slateEditor({
        admin: {
          elements: ['h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'link', 'upload', 'blockquote'],
        },
      }),
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Category',
    },
    {
      name: 'author',
      type: 'group',
      label: 'Author',
      fields: [
        {
          name: 'name',
          type: 'text',
          defaultValue: 'Dwianto Capital Team',
        },
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Managing Partner',
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      label: 'Publish Date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Archived', value: 'archived' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
}

export default Posts
