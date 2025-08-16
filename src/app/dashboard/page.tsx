'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Package, 
  Search, 
  TrendingUp, 
  Share2, 
  Plus,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  // Mock data for now - will be replaced with real data from API
  const stats = {
    totalProducts: 12,
    seoTasks: 3,
    rankAlerts: 1,
    socialQueue: 5,
    recentWins: 2
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <Button asChild>
          <Link href="/dashboard/products/import">
            <Plus className="mr-2 h-4 w-4" />
            Import Products
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Products in your store
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SEO Tasks</CardTitle>
            <Search className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.seoTasks}</div>
            <p className="text-xs text-muted-foreground">
              Products needing optimization
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rank Alerts</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.rankAlerts}</div>
            <p className="text-xs text-muted-foreground">
              Keywords with position drops
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Social Queue</CardTitle>
            <Share2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.socialQueue}</div>
            <p className="text-xs text-muted-foreground">
              Posts scheduled
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to optimize your TPT store
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link href="/dashboard/seo">
                <span>Optimize SEO for Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link href="/dashboard/rankings">
                <span>Check Keyword Rankings</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link href="/dashboard/social">
                <span>Generate Social Content</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Wins</CardTitle>
            <CardDescription>
              Your latest SEO improvements and ranking gains
            </CardDescription>
          </CardHeader>
          <CardContent>
            {stats.recentWins > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>"Math Centers" moved from #15 to #8 for "elementary math"</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>"Reading Comprehension" SEO score improved from 65 to 89</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No recent wins yet. Start optimizing your products!
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Getting Started */}
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>
            Complete these steps to get the most out of TPT Seller App
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <div className="flex-1">
                <p className="font-medium">Import Your Products</p>
                <p className="text-sm text-muted-foreground">
                  Upload a CSV or copy/paste your TPT product details
                </p>
              </div>
              <Button size="sm" asChild>
                <Link href="/dashboard/products/import">Get Started</Link>
              </Button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <div className="flex-1">
                <p className="font-medium">Add Target Keywords</p>
                <p className="text-sm text-muted-foreground">
                  Identify the search terms you want to rank for
                </p>
              </div>
              <Button size="sm" variant="outline" asChild>
                <Link href="/dashboard/rankings">Add Keywords</Link>
              </Button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <div className="flex-1">
                <p className="font-medium">Optimize Your Content</p>
                <p className="text-sm text-muted-foreground">
                  Use AI to improve titles, descriptions, and SEO scores
                </p>
              </div>
              <Button size="sm" variant="outline" asChild>
                <Link href="/dashboard/seo">Start Optimizing</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
