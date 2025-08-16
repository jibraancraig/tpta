import { Job } from "bullmq"
import { createClient } from "@supabase/supabase-js"
import dotenv from "dotenv"

dotenv.config({ path: "../../.env.local" })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface PostDispatchJobData {
  workspaceId: string
  postId?: string
}

export async function postDispatchProcessor(job: Job<PostDispatchJobData>) {
  const { workspaceId, postId } = job.data

  console.log(`📤 Processing post dispatch for workspace: ${workspaceId}`)

  try {
    // Get posts to dispatch
    let postsQuery = supabase
      .from("social_posts")
      .select("*")
      .eq("workspace_id", workspaceId)
      .eq("status", "queued")
      .lte("scheduled_for", new Date().toISOString())

    if (postId) {
      postsQuery = postsQuery.eq("id", postId)
    }

    const { data: posts, error: postsError } = await postsQuery

    if (postsError) {
      throw new Error(`Failed to fetch posts: ${postsError.message}`)
    }

    if (!posts || posts.length === 0) {
      console.log("No posts found for dispatch")
      return
    }

    console.log(`📝 Dispatching ${posts.length} social media posts`)

    // Process each post
    for (const post of posts) {
      try {
        console.log(`📤 Dispatching post ${post.id} to ${post.network}`)

        // Simulate posting to social media platforms
        // In production, this would integrate with Buffer, Hootsuite, or direct APIs
        const success = await dispatchToSocialPlatform(post)

        if (success) {
          // Update post status to sent
          const { error: updateError } = await supabase
            .from("social_posts")
            .update({
              status: "sent",
              response: {
                dispatched_at: new Date().toISOString(),
                platform: post.network,
                success: true,
              },
            })
            .eq("id", post.id)

          if (updateError) {
            console.error(
              `Failed to update post ${post.id} status:`,
              updateError
            )
          } else {
            console.log(
              `✅ Post ${post.id} dispatched successfully to ${post.network}`
            )
          }
        } else {
          // Update post status to failed
          const { error: updateError } = await supabase
            .from("social_posts")
            .update({
              status: "failed",
              response: {
                dispatched_at: new Date().toISOString(),
                platform: post.network,
                success: false,
                error: "Failed to dispatch post",
              },
            })
            .eq("id", post.id)

          if (updateError) {
            console.error(
              `Failed to update post ${post.id} status:`,
              updateError
            )
          } else {
            console.log(
              `❌ Post ${post.id} failed to dispatch to ${post.network}`
            )
          }
        }

        // Add delay between posts to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 2000))
      } catch (error) {
        console.error(`Failed to dispatch post ${post.id}:`, error)

        // Mark post as failed
        await supabase
          .from("social_posts")
          .update({
            status: "failed",
            response: {
              dispatched_at: new Date().toISOString(),
              platform: post.network,
              success: false,
              error: error instanceof Error ? error.message : "Unknown error",
            },
          })
          .eq("id", post.id)
      }
    }

    // Update job status
    await job.updateProgress(100)

    console.log(`✅ Post dispatch completed for workspace: ${workspaceId}`)
  } catch (error) {
    console.error(
      `❌ Post dispatch failed for workspace ${workspaceId}:`,
      error
    )
    throw error
  }
}

async function dispatchToSocialPlatform(post: any): Promise<boolean> {
  // Simulate API calls to social media platforms
  // In production, implement actual integrations

  try {
    switch (post.network) {
      case "pinterest":
        return await dispatchToPinterest(post)
      case "instagram":
        return await dispatchToInstagram(post)
      case "facebook":
        return await dispatchToFacebook(post)
      default:
        console.warn(`Unknown social platform: ${post.network}`)
        return false
    }
  } catch (error) {
    console.error(`Error dispatching to ${post.network}:`, error)
    return false
  }
}

async function dispatchToPinterest(post: any): Promise<boolean> {
  // Simulate Pinterest API call
  console.log(`📌 Pinning to Pinterest: ${post.title || "Untitled"}`)

  // Simulate network delay and potential failure
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // 90% success rate for demo
  return Math.random() > 0.1
}

async function dispatchToInstagram(post: any): Promise<boolean> {
  // Simulate Instagram API call
  console.log(`📷 Posting to Instagram: ${post.body?.substring(0, 50)}...`)

  // Simulate network delay and potential failure
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // 85% success rate for demo
  return Math.random() > 0.15
}

async function dispatchToFacebook(post: any): Promise<boolean> {
  // Simulate Facebook API call
  console.log(`📘 Posting to Facebook: ${post.title || "Untitled"}`)

  // Simulate network delay and potential failure
  await new Promise((resolve) => setTimeout(resolve, 1200))

  // 95% success rate for demo
  return Math.random() > 0.05
}
