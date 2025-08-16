export interface Workspace {
  id: string
  owner_id: string
  name: string
  plan: 'free' | 'starter' | 'pro'
  created_at: string
}

export interface Product {
  id: string
  workspace_id: string
  external_id?: string
  title: string
  description: string
  tags: string[]
  price?: number
  subject?: string
  grade?: string
  format?: string
  preview_url?: string
  last_synced_at?: string
  created_at: string
}

export interface ProductVersion {
  id: string
  product_id: string
  source: 'import' | 'ai-rewrite' | 'manual'
  title: string
  description: string
  tags: string[]
  seo_score?: number
  change_note?: string
  created_at: string
}

export interface Keyword {
  id: string
  workspace_id: string
  phrase: string
  importance: number
  created_at: string
}

export interface ProductKeyword {
  product_id: string
  keyword_id: string
}

export interface Ranking {
  id: string
  workspace_id: string
  keyword_id: string
  product_id?: string
  position?: number
  market: string
  captured_at: string
}

export interface SocialPost {
  id: string
  workspace_id: string
  network: 'pinterest' | 'instagram' | 'facebook'
  product_id?: string
  title?: string
  body?: string
  media_url?: string
  scheduled_for?: string
  status: 'draft' | 'queued' | 'sent' | 'failed'
  response: Record<string, any>
  created_at: string
}

export interface Job {
  id: string
  workspace_id: string
  kind: 'rank_fetch' | 'keyword_refresh' | 'weekly_report' | 'post_dispatch'
  payload: Record<string, any>
  status: 'queued' | 'running' | 'done' | 'failed'
  scheduled_for?: string
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: string
  workspace_id: string
  actor_id?: string
  action: string
  entity?: string
  entity_id?: string
  meta: Record<string, any>
  created_at: string
}

export interface Subscription {
  id: string
  workspace_id: string
  stripe_customer_id?: string
  stripe_subscription_id?: string
  plan: 'free' | 'starter' | 'pro'
  tracked_keywords_limit: number
  ai_tokens_limit: number
  created_at: string
}

export interface Integration {
  id: string
  workspace_id: string
  kind: 'tpt' | 'buffer' | 'pinterest' | 'mailerlite'
  access_token?: string
  refresh_token?: string
  meta: Record<string, any>
  connected: boolean
  created_at: string
}

export interface User {
  id: string
  email: string
  created_at: string
}

export interface SEOOptimizationRequest {
  productId: string
  keywords: string[]
  tone: 'professional' | 'friendly' | 'enthusiastic' | 'educational'
  maxLength: number
  includeKeywords: boolean
}

export interface SEOOptimizationResult {
  title: string
  description: string
  seoScore: number
  suggestions: string[]
}

export interface KeywordSuggestion {
  phrase: string
  searchVolume: number
  competition: 'low' | 'medium' | 'high'
  relevance: number
}
