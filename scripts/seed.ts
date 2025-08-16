import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function seedDatabase() {
  console.log('🌱 Starting database seed...')

  try {
    // Create demo user (you'll need to create this user manually in Supabase Auth first)
    // For now, we'll use a placeholder user ID
    const demoUserId = 'demo-user-id' // Replace with actual user ID from Supabase Auth
    
    // Create workspace
    console.log('Creating workspace...')
    const { data: workspace, error: workspaceError } = await supabase
      .from('workspaces')
      .insert({
        owner_id: demoUserId,
        name: 'Demo TPT Store',
        plan: 'pro'
      })
      .select()
      .single()

    if (workspaceError) {
      console.error('Error creating workspace:', workspaceError)
      return
    }

    console.log('✅ Workspace created:', workspace.id)

    // Create demo products
    console.log('Creating demo products...')
    const demoProducts = [
      {
        workspace_id: workspace.id,
        external_id: 'demo-math-1',
        title: 'Math Centers for Elementary Students',
        description: 'Engaging math activities for grades K-5. Includes hands-on centers, worksheets, and assessment tools.',
        tags: ['math', 'elementary', 'centers', 'activities'],
        price: 4.99,
        subject: 'Math',
        grade: 'K-5',
        format: 'PDF',
        preview_url: 'https://example.com/math-centers-preview.jpg'
      },
      {
        workspace_id: workspace.id,
        external_id: 'demo-reading-1',
        title: 'Reading Comprehension Worksheets',
        description: 'Comprehensive reading practice for middle school students. Covers fiction and non-fiction texts.',
        tags: ['reading', 'comprehension', 'middle school', 'worksheets'],
        price: 3.99,
        subject: 'Reading',
        grade: '6-8',
        format: 'PDF',
        preview_url: 'https://example.com/reading-worksheets-preview.jpg'
      },
      {
        workspace_id: workspace.id,
        external_id: 'demo-science-1',
        title: 'Science Experiments for Kids',
        description: 'Fun and educational science experiments perfect for elementary classrooms.',
        tags: ['science', 'experiments', 'elementary', 'hands-on'],
        price: 5.99,
        subject: 'Science',
        grade: 'K-5',
        format: 'PDF',
        preview_url: 'https://example.com/science-experiments-preview.jpg'
      }
    ]

    const { data: products, error: productsError } = await supabase
      .from('products')
      .insert(demoProducts)
      .select()

    if (productsError) {
      console.error('Error creating products:', productsError)
      return
    }

    console.log('✅ Products created:', products.length)

    // Create product versions
    console.log('Creating product versions...')
    const productVersions = []
    for (const product of products) {
      productVersions.push({
        product_id: product.id,
        source: 'import',
        title: product.title,
        description: product.description,
        tags: product.tags,
        seo_score: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
        change_note: 'Initial import'
      })
    }

    const { error: versionsError } = await supabase
      .from('product_versions')
      .insert(productVersions)

    if (versionsError) {
      console.error('Error creating product versions:', versionsError)
      return
    }

    console.log('✅ Product versions created')

    // Create keywords
    console.log('Creating keywords...')
    const demoKeywords = [
      { phrase: 'math centers', importance: 5 },
      { phrase: 'elementary math', importance: 4 },
      { phrase: 'math activities', importance: 4 },
      { phrase: 'reading comprehension', importance: 5 },
      { phrase: 'middle school reading', importance: 4 },
      { phrase: 'science experiments', importance: 4 },
      { phrase: 'hands-on learning', importance: 3 },
      { phrase: 'teacher resources', importance: 3 }
    ]

    const { data: keywords, error: keywordsError } = await supabase
      .from('keywords')
      .insert(demoKeywords.map(k => ({ ...k, workspace_id: workspace.id })))
      .select()

    if (keywordsError) {
      console.error('Error creating keywords:', keywordsError)
      return
    }

    console.log('✅ Keywords created:', keywords.length)

    // Create product-keyword relationships
    console.log('Creating product-keyword relationships...')
    const productKeywords = []
    for (const product of products) {
      if (product.subject === 'Math') {
        productKeywords.push(
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'math centers')!.id },
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'elementary math')!.id },
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'math activities')!.id }
        )
      } else if (product.subject === 'Reading') {
        productKeywords.push(
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'reading comprehension')!.id },
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'middle school reading')!.id }
        )
      } else if (product.subject === 'Science') {
        productKeywords.push(
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'science experiments')!.id },
          { product_id: product.id, keyword_id: keywords.find(k => k.phrase === 'hands-on learning')!.id }
        )
      }
    }

    const { error: productKeywordsError } = await supabase
      .from('product_keywords')
      .insert(productKeywords)

    if (productKeywordsError) {
      console.error('Error creating product-keyword relationships:', productKeywordsError)
      return
    }

    console.log('✅ Product-keyword relationships created')

    // Create demo rankings (last 30 days)
    console.log('Creating demo rankings...')
    const rankings = []
    const today = new Date()
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      for (const keyword of keywords) {
        // Simulate realistic ranking fluctuations
        const basePosition = Math.floor(Math.random() * 30) + 1
        const variation = Math.floor(Math.random() * 10) - 5
        const position = Math.max(1, basePosition + variation)
        
        rankings.push({
          workspace_id: workspace.id,
          keyword_id: keyword.id,
          position,
          market: 'tpt',
          captured_at: date.toISOString()
        })
      }
    }

    const { error: rankingsError } = await supabase
      .from('rankings')
      .insert(rankings)

    if (rankingsError) {
      console.error('Error creating rankings:', rankingsError)
      return
    }

    console.log('✅ Rankings created:', rankings.length)

    // Create demo social posts
    console.log('Creating demo social posts...')
    const socialPosts = [
      {
        workspace_id: workspace.id,
        network: 'pinterest',
        product_id: products[0].id,
        title: 'Math Centers for Elementary Students',
        body: 'Transform your math lessons with these engaging centers! Perfect for K-5 classrooms.',
        status: 'sent',
        scheduled_for: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        workspace_id: workspace.id,
        network: 'instagram',
        product_id: products[1].id,
        title: '',
        body: '📚 Reading comprehension made easy! These worksheets are perfect for middle school students.',
        status: 'queued',
        scheduled_for: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    const { error: socialPostsError } = await supabase
      .from('social_posts')
      .insert(socialPosts)

    if (socialPostsError) {
      console.error('Error creating social posts:', socialPostsError)
      return
    }

    console.log('✅ Social posts created')

    // Create subscription
    console.log('Creating subscription...')
    const { error: subscriptionError } = await supabase
      .from('subscriptions')
      .insert({
        workspace_id: workspace.id,
        plan: 'pro',
        tracked_keywords_limit: 1000,
        ai_tokens_limit: 100000
      })

    if (subscriptionError) {
      console.error('Error creating subscription:', subscriptionError)
      return
    }

    console.log('✅ Subscription created')

    console.log('🎉 Database seeding completed successfully!')
    console.log(`📊 Created: ${products.length} products, ${keywords.length} keywords, ${rankings.length} rankings`)
    console.log(`🏢 Workspace: ${workspace.name} (${workspace.id})`)

  } catch (error) {
    console.error('❌ Error during seeding:', error)
  }
}

// Run the seed function
seedDatabase()
  .then(() => {
    console.log('✅ Seed script completed')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Seed script failed:', error)
    process.exit(1)
  })
