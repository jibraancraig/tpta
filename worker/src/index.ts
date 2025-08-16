import { Queue, Worker } from "bullmq"
import Redis from "ioredis"
import dotenv from "dotenv"
import { rankFetchProcessor } from "./processors/rankFetchProcessor"
import { keywordRefreshProcessor } from "./processors/keywordRefreshProcessor"
import { weeklyReportProcessor } from "./processors/weeklyReportProcessor"
import { postDispatchProcessor } from "./processors/postDispatchProcessor"

// Load environment variables
dotenv.config({ path: "../.env.local" })

const redisUrl = process.env.UPSTASH_REDIS_REST_URL!
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN!

if (!redisUrl || !redisToken) {
  console.error("Missing Redis environment variables")
  process.exit(1)
}

// Initialize Redis connection
const redis = new Redis(redisUrl, {
  password: redisToken,
  maxRetriesPerRequest: 3,
})

// Define queues
export const rankFetchQueue = new Queue("rankFetch", { connection: redis })
export const keywordRefreshQueue = new Queue("keywordRefresh", {
  connection: redis,
})
export const weeklyReportQueue = new Queue("weeklyReport", {
  connection: redis,
})
export const postDispatchQueue = new Queue("postDispatch", {
  connection: redis,
})

// Initialize workers
const rankFetchWorker = new Worker("rankFetch", rankFetchProcessor, {
  connection: redis,
})
const keywordRefreshWorker = new Worker(
  "keywordRefresh",
  keywordRefreshProcessor,
  { connection: redis }
)
const weeklyReportWorker = new Worker("weeklyReport", weeklyReportProcessor, {
  connection: redis,
})
const postDispatchWorker = new Worker("postDispatch", postDispatchProcessor, {
  connection: redis,
})

// Worker event handlers
rankFetchWorker.on("completed", (job) => {
  console.log(`✅ Rank fetch job ${job.id} completed`)
})

rankFetchWorker.on("failed", (job, err) => {
  console.error(
    `❌ Rank fetch job ${job?.id || "unknown"} failed:`,
    err.message
  )
})

keywordRefreshWorker.on("completed", (job) => {
  console.log(`✅ Keyword refresh job ${job.id} completed`)
})

keywordRefreshWorker.on("failed", (job, err) => {
  console.error(
    `❌ Keyword refresh job ${job?.id || "unknown"} failed:`,
    err.message
  )
})

weeklyReportWorker.on("completed", (job) => {
  console.log(`✅ Weekly report job ${job.id} completed`)
})

weeklyReportWorker.on("failed", (job, err) => {
  console.error(
    `❌ Weekly report job ${job?.id || "unknown"} failed:`,
    err.message
  )
})

postDispatchWorker.on("completed", (job) => {
  console.log(`✅ Post dispatch job ${job.id} completed`)
})

postDispatchWorker.on("failed", (job, err) => {
  console.error(
    `❌ Post dispatch job ${job?.id || "unknown"} failed:`,
    err.message
  )
})

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("🛑 Shutting down workers...")

  await rankFetchWorker.close()
  await keywordRefreshWorker.close()
  await weeklyReportWorker.close()
  await postDispatchWorker.close()

  await redis.quit()

  console.log("✅ Workers shut down gracefully")
  process.exit(0)
})

process.on("SIGINT", async () => {
  console.log("🛑 Shutting down workers...")

  await rankFetchWorker.close()
  await keywordRefreshWorker.close()
  await weeklyReportWorker.close()
  await postDispatchWorker.close()

  await redis.quit()

  console.log("✅ Workers shut down gracefully")
  process.exit(0)
})

console.log("🚀 TPT Seller Worker started")
console.log("📊 Queues initialized:")
console.log("  - rankFetch")
console.log("  - keywordRefresh")
console.log("  - weeklyReport")
console.log("  - postDispatch")
console.log("⏳ Waiting for jobs...")
