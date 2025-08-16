import { createClient } from "@supabase/supabase-js"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import type { Product, ProductVersion, AuditLog } from "./types"

// Supabase configuration - hardcoded for Vercel deployment
const supabaseUrl = "https://mcdgxnptzxdqtzwywoot.supabase.co"
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZGd4bnB0enhkcXR6d3l3b290Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzMzkyNjEsImV4cCI6MjA3MDkxNTI2MX0.1Vh4XObStmZlvsmtGnSWhSzQduJLg5iXzHoF4"

console.log("Supabase client config:", {
  supabaseUrl,
  hasAnonKey: !!supabaseAnonKey,
})

// Client-side Supabase client
export const supabase = createClientComponentClient({
  supabaseUrl: "https://mcdgxnptzxdqtzwywoot.supabase.co",
  supabaseKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZGd4bnB0enhkcXR6d3l3b290Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzMzkyNjEsImV4cCI6MjA3MDkxNTI2MX0.1Vh4XObStmZlvsmtGnSWhSzQduJLg5K2-lS5iXzHoF4",
})

// Server-side Supabase client with service role key
export const supabaseAdmin = createClient(
  "https://mcdgxnptzxdqtzwywoot.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZGd4bnB0enhkcXR6d3l3b290Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTMzOTI2MSwiZXhwIjoyMDcwOTE1MjYxfQ.dAxERwgEYXlZMFzt33_9snEW6_D1oIr8i0yXQa1TAdw",
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
)

// Database helper functions
export async function getWorkspaceByUserId(userId: string) {
  const { data, error } = await supabaseAdmin
    .from("workspaces")
    .select("*")
    .eq("owner_id", userId)
    .single()

  if (error) throw error
  return data
}

export async function createWorkspace(userId: string, name: string) {
  const { data, error } = await supabaseAdmin
    .from("workspaces")
    .insert({
      owner_id: userId,
      name,
      plan: "free",
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getProductsByWorkspace(workspaceId: string) {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select(
      `
      *,
      product_versions (*),
      product_keywords (
        keywords (*)
      )
    `
    )
    .eq("workspace_id", workspaceId)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data
}

export async function createProduct(
  workspaceId: string,
  productData: Partial<Product>
) {
  const { data, error } = await supabaseAdmin
    .from("products")
    .insert({
      ...productData,
      workspace_id: workspaceId,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function createProductVersion(
  versionData: Partial<ProductVersion>
) {
  const { data, error } = await supabaseAdmin
    .from("product_versions")
    .insert(versionData)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getKeywordsByWorkspace(workspaceId: string) {
  const { data, error } = await supabaseAdmin
    .from("keywords")
    .select("*")
    .eq("workspace_id", workspaceId)
    .order("importance", { ascending: false })

  if (error) throw error
  return data
}

export async function createKeyword(
  workspaceId: string,
  phrase: string,
  importance: number = 3
) {
  const { data, error } = await supabaseAdmin
    .from("keywords")
    .insert({
      workspace_id: workspaceId,
      phrase,
      importance,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getRankingsByProduct(
  productId: string,
  keywordId?: string
) {
  let query = supabaseAdmin
    .from("rankings")
    .select(
      `
      *,
      keywords (*)
    `
    )
    .eq("product_id", productId)
    .order("captured_at", { ascending: true })

  if (keywordId) {
    query = query.eq("keyword_id", keywordId)
  }

  const { data, error } = await query

  if (error) throw error
  return data
}

export async function createAuditLog(logData: Partial<AuditLog>) {
  const { data, error } = await supabaseAdmin
    .from("audit_logs")
    .insert(logData)
    .select()
    .single()

  if (error) throw error
  return data
}
