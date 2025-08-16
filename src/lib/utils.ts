import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function generateSEOScore(title: string, description: string, keywords: string[]): number {
  let score = 0
  
  // Title length (optimal: 50-60 characters)
  if (title.length >= 50 && title.length <= 60) score += 25
  else if (title.length >= 40 && title.length <= 70) score += 15
  
  // Description length (optimal: 150-160 characters)
  if (description.length >= 150 && description.length <= 160) score += 25
  else if (description.length >= 120 && description.length <= 200) score += 15
  
  // Keyword inclusion in title
  const titleLower = title.toLowerCase()
  keywords.forEach(keyword => {
    if (titleLower.includes(keyword.toLowerCase())) score += 10
  })
  
  // Keyword density in description (1-2% is optimal)
  const descriptionLower = description.toLowerCase()
  keywords.forEach(keyword => {
    const keywordLower = keyword.toLowerCase()
    const matches = (descriptionLower.match(new RegExp(keywordLower, 'g')) || []).length
    const density = (matches * keywordLower.length) / descriptionLower.length
    if (density >= 0.01 && density <= 0.02) score += 10
    else if (density > 0.02) score += 5
  })
  
  return Math.min(score, 100)
}
