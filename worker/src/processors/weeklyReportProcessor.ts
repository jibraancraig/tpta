import { Job } from "bullmq"
import { createClient } from "@supabase/supabase-js"
import dotenv from "dotenv"

dotenv.config({ path: "../../.env.local" })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface WeeklyReportJobData {
  workspaceId: string
  weekStart?: string
}

export async function weeklyReportProcessor(job: Job<WeeklyReportJobData>) {
  const { workspaceId, weekStart } = job.data

  console.log(`📊 Processing weekly report for workspace: ${workspaceId}`)

  try {
    // Calculate week start if not provided
    const startDate = weekStart ? new Date(weekStart) : getWeekStart()
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + 7)

    console.log(
      `📅 Generating report for week: ${startDate.toISOString()} to ${endDate.toISOString()}`
    )

    // Get rankings data for the week
    const { data: rankings, error: rankingsError } = await supabase
      .from("rankings")
      .select(
        `
        *,
        keywords (phrase)
      `
      )
      .eq("workspace_id", workspaceId)
      .gte("captured_at", startDate.toISOString())
      .lt("captured_at", endDate.toISOString())
      .order("captured_at", { ascending: true })

    if (rankingsError) {
      throw new Error(`Failed to fetch rankings: ${rankingsError.message}`)
    }

    // Get products data
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("*")
      .eq("workspace_id", workspaceId)

    if (productsError) {
      throw new Error(`Failed to fetch products: ${productsError.message}`)
    }

    // Generate insights
    const insights = generateWeeklyInsights(rankings || [], products || [])

    // Save report to database
    const { error: reportError } = await supabase.from("audit_logs").insert({
      workspace_id: workspaceId,
      action: "weekly_report_generated",
      entity: "report",
      meta: {
        week_start: startDate.toISOString(),
        week_end: endDate.toISOString(),
        insights,
        rankings_count: rankings?.length || 0,
        products_count: products?.length || 0,
      },
    })

    if (reportError) {
      console.error("Failed to save weekly report:", reportError)
    }

    // Here you could also send email reports, create PDFs, etc.
    console.log("📧 Weekly report insights:", insights)

    // Update job status
    await job.updateProgress(100)

    console.log(`✅ Weekly report completed for workspace: ${workspaceId}`)
  } catch (error) {
    console.error(
      `❌ Weekly report failed for workspace ${workspaceId}:`,
      error
    )
    throw error
  }
}

function getWeekStart(): Date {
  const now = new Date()
  const dayOfWeek = now.getDay()
  const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1) // Adjust for Sunday
  const monday = new Date(now.setDate(diff))
  monday.setHours(0, 0, 0, 0)
  return monday
}

function generateWeeklyInsights(rankings: any[], products: any[]): any {
  const insights: any = {
    summary: "",
    topPerformers: [],
    improvements: [],
    recommendations: [],
  }

  if (rankings.length === 0) {
    insights.summary = "No ranking data available for this week."
    return insights
  }

  // Analyze ranking changes
  const keywordPerformance = analyzeKeywordPerformance(rankings)

  // Generate summary
  const totalKeywords = new Set(rankings.map((r) => r.keyword_id)).size
  const improvedKeywords = keywordPerformance.filter((k) => k.change > 0).length
  const declinedKeywords = keywordPerformance.filter((k) => k.change < 0).length

  insights.summary = `This week, ${totalKeywords} keywords were tracked. ${improvedKeywords} keywords improved in ranking, while ${declinedKeywords} declined.`

  // Top performers
  insights.topPerformers = keywordPerformance
    .filter((k) => k.change > 0)
    .sort((a, b) => b.change - a.change)
    .slice(0, 3)
    .map((k) => ({
      keyword: k.phrase,
      improvement: k.change,
      currentPosition: k.currentPosition,
    }))

  // Areas for improvement
  insights.improvements = keywordPerformance
    .filter((k) => k.change < 0)
    .sort((a, b) => a.change - b.change)
    .slice(0, 3)
    .map((k) => ({
      keyword: k.phrase,
      decline: Math.abs(k.change),
      currentPosition: k.currentPosition,
    }))

  // Recommendations
  if (insights.improvements.length > 0) {
    insights.recommendations.push(
      "Focus on optimizing content for keywords that declined in ranking"
    )
  }

  if (insights.topPerformers.length > 0) {
    insights.recommendations.push(
      "Continue optimizing content for keywords that are performing well"
    )
  }

  if (products.length < 10) {
    insights.recommendations.push(
      "Consider adding more products to increase keyword coverage"
    )
  }

  return insights
}

function analyzeKeywordPerformance(rankings: any[]): any[] {
  const keywordMap = new Map()

  // Group rankings by keyword
  rankings.forEach((ranking) => {
    const keywordId = ranking.keyword_id
    const phrase = ranking.keywords?.phrase || "Unknown"

    if (!keywordMap.has(keywordId)) {
      keywordMap.set(keywordId, {
        phrase,
        positions: [],
        keywordId,
      })
    }

    keywordMap.get(keywordId).positions.push({
      position: ranking.position,
      date: ranking.captured_at,
    })
  })

  // Calculate changes for each keyword
  return Array.from(keywordMap.values()).map((keyword) => {
    const positions = keyword.positions.sort(
      (a: any, b: any) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
    )

    if (positions.length < 2) {
      return {
        phrase: keyword.phrase,
        change: 0,
        currentPosition: positions[0]?.position || 0,
      }
    }

    const firstPosition = positions[0].position
    const lastPosition = positions[positions.length - 1].position
    const change = firstPosition - lastPosition // Positive = improvement

    return {
      phrase: keyword.phrase,
      change,
      currentPosition: lastPosition,
    }
  })
}
