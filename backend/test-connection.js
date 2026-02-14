import 'dotenv/config'
import { MongoClient, ServerApiVersion } from 'mongodb'
import dns from 'dns'

// Force IPv4 first to avoid DNS issues
dns.setDefaultResultOrder('ipv4first')

const uri = process.env.DATABASE_URI

console.log('Testing MongoDB connection...')
console.log('URI:', uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'))

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
})

async function run() {
  try {
    await client.connect()
    console.log('✅ Successfully connected to MongoDB!')
    
    await client.db("admin").command({ ping: 1 })
    console.log('✅ Pinged deployment successfully!')
    
    const db = client.db('dwiproject-prod')
    console.log('Database:', db.databaseName)
    
    const collections = await db.listCollections().toArray()
    console.log('Collections:', collections.length)
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
    process.exit(1)
  } finally {
    await client.close()
    console.log('Connection closed.')
  }
}

run().catch(console.dir)
