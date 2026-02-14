import { buildConfig } from 'payload/config'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { webpackBundler } from '@payloadcms/bundler-webpack'
import { slateEditor } from '@payloadcms/richtext-slate'
import path from 'path'

import Users from './src/collections/Users'
import Media from './src/collections/Media'
import Posts from './src/collections/Posts'
import Categories from './src/collections/Categories'

export default buildConfig({
  // Switch between localhost and ngrok:
  // serverURL: 'http://localhost:3001', // Uncomment untuk localhost
  serverURL: 'https://195c-119-235-222-79.ngrok-free.app', // Uncomment untuk ngrok
  admin: {
    user: Users.slug,
    bundler: webpackBundler(),
    meta: {
      titleSuffix: ' - Dwianto Capital CMS',
      favicon: '/favicon.ico',
    },
  },
  editor: slateEditor({}),
  collections: [Users, Media, Posts, Categories],
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, 'generated-schema.graphql'),
  },
  cors: [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://195c-119-235-222-79.ngrok-free.app',
  ],
  csrf: [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://195c-119-235-222-79.ngrok-free.app',
  ],
})
