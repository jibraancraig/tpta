import { Job } from 'bullmq'
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '../../.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface RankFetchJobData {
  workspaceId: string
  keywordIds?: string[]
  productIds?: string[]
}

export async function rankFetchProcessor(job: Job<RankFetchJobData>) {
  const { workspaceId, keywordIds, productIds } = job.data
  
  console.log(`🔍 Processing rank fetch for workspace: ${workspaceId}`)
  
  try {
    // Get keywords to check
    let keywordsQuery = supabase
      .from('keywords')
      .select('*')
      .eq('workspace_id', workspaceId)
    
    if (keywordIds && keywordIds.length > 0) {
      keywordsQuery = keywordsQuery.in('id', keywordIds)
    }
    
    const { data: keywords, error: keywordsError } = await keywordsQuery
    
    if (keywordsError) {
      throw new Error(`Failed to fetch keywords: ${keywordsError.message}`)
    }
    
    if (!keywords || keywords.length === 0) {
      console.log('No keywords found for rank checking')
      return
    }
    
    console.log(`📊 Checking ranks for ${keywords.length} keywords`)
    
    // For each keyword, simulate checking TPT search rankings
    // In production, this would use Playwright or similar to scrape TPT search results
    for (const keyword of keywords) {
      try {
        // Simulate rank checking with random position
        const position = Math.floor(Math.random() * 50) + 1
        
        // Save the ranking
        const { error: rankingError } = await supabase
          .from('rankings')
          .insert({
            workspace_id: workspaceId,
            keyword_id: keyword.id,
            position,
            market: 'tpt',
            captured_at: new Date().toISOString()
          })
        
        if (rankingError) {
          console.error(`Failed to save ranking for keyword ${keyword.phrase}:`, rankingError)
        } else {
          console.log(`✅ Saved ranking for "${keyword.phrase}": #${position}`)
        }
        
        // Add delay to avoid overwhelming TPT servers
        await new Promise(resolve => setTimeout(resolve, 1000))
        
      } catch (error) {
        console.error(`Failed to check rank for keyword ${keyword.phrase}:`, error)
      }
    }
    
    // Update job status
    await job.updateProgress(100)
    
    console.log(`✅ Rank fetch completed for workspace: ${workspaceId}`)
    
  } catch (error) {
    console.error(`❌ Rank fetch failed for workspace ${workspaceId}:`, error)
    throw error
  }
}
