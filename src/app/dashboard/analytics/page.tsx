'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Eye,
  Download,
  Calendar,
  Target,
  Users
} from 'lucide-react'

// Mock data - will be replaced with real API calls
const mockAnalytics = {
  overview: {
    totalProducts: 12,
    totalViews: 15420,
    totalSales: 89,
    conversionRate: 0.58,
    avgRating: 4.7,
    totalRevenue: 445.50
  },
  trends: {
    views: { current: 15420, previous: 12850, change: 20.0 },
    sales: { current: 89, previous: 72, change: 23.6 },
    revenue: { current: 445.50, previous: 360.00, change: 23.8 }
  },
  topProducts: [
    {
      id: '1',
      title: 'Math Centers for Elementary Students',
      views: 3200,
      sales: 15,
      revenue: 74.85,
      rating: 4.8
    },
    {
      id: '2',
      title: 'Reading Comprehension Worksheets',
      views: 2800,
      sales: 12,
      revenue: 47.88,
      rating: 4.6
    }
  ],
  keywords: [
    { phrase: 'math centers', position: 8, change: 7, volume: 'high' },
    { phrase: 'elementary math', position: 12, change: 0, volume: 'medium' },
    { phrase: 'reading comprehension', position: 25, change: -7, volume: 'high' }
  ]
}

export default function AnalyticsPage() {
  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <TrendingUp className="h-4 w-4 text-gray-400" />
  }

  const getTrendColor = (change: number) => {
    if (change > 0) return 'text-green-600'
    if (change < 0) return 'text-red-600'
    return 'text-gray-500'
  }

  const getVolumeBadge = (volume: string) => {
    switch (volume) {
      case 'high': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground">
            Track your TPT store performance and discover growth opportunities
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Last 30 Days
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.overview.totalViews.toLocaleString()}</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              {getTrendIcon(mockAnalytics.trends.views.change)}
              <span className={getTrendColor(mockAnalytics.trends.views.change)}>
                {mockAnalytics.trends.views.change > 0 ? '+' : ''}{mockAnalytics.trends.views.change}%
              </span>
              <span>from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.overview.totalSales}</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              {getTrendIcon(mockAnalytics.trends.sales.change)}
              <span className={getTrendColor(mockAnalytics.trends.sales.change)}>
                {mockAnalytics.trends.sales.change > 0 ? '+' : ''}{mockAnalytics.trends.sales.change}%
              </span>
              <span>from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAnalytics.overview.conversionRate}%</div>
            <p className="text-xs text-muted-foreground">
              Views to sales ratio
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${mockAnalytics.overview.totalRevenue}</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              {getTrendIcon(mockAnalytics.trends.revenue.change)}
              <span className={getTrendColor(mockAnalytics.trends.revenue.change)}>
                {mockAnalytics.trends.revenue.change > 0 ? '+' : ''}{mockAnalytics.trends.revenue.change}%
              </span>
              <span>from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
            <CardDescription>
              Your best-selling products this month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAnalytics.topProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm line-clamp-1">{product.title}</h4>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                      <span>{product.views.toLocaleString()} views</span>
                      <span>{product.sales} sales</span>
                      <span>⭐ {product.rating}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">
                      ${product.revenue}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Revenue
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Keyword Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Keyword Performance</CardTitle>
            <CardDescription>
              How your target keywords are ranking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAnalytics.keywords.map((keyword, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{keyword.phrase}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={getVolumeBadge(keyword.volume)}>
                        {keyword.volume} volume
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">
                      #{keyword.position}
                    </div>
                    <div className={`text-xs ${getTrendColor(keyword.change)}`}>
                      {keyword.change > 0 ? '+' : ''}{keyword.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
          <CardDescription>
            AI-powered recommendations to improve your store performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-green-600 flex items-center">
                <TrendingUp className="mr-2 h-4 w-4" />
                What's Working Well
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Math Centers product has strong conversion rate (4.7%)</li>
                <li>• "math centers" keyword improved 7 positions this month</li>
                <li>• High engagement on Pinterest content</li>
                <li>• Consistent daily view growth</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-orange-600 flex items-center">
                <Target className="mr-2 h-4 w-4" />
                Opportunities for Growth
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Reading comprehension keyword dropped 7 positions</li>
                <li>• Consider adding more grade-specific keywords</li>
                <li>• Expand social media presence on Instagram</li>
                <li>• Create seasonal content for upcoming holidays</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">SEO Analysis</CardTitle>
            <CardDescription>
              Get detailed SEO insights for your products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              <BarChart3 className="mr-2 h-4 w-4" />
              Run SEO Analysis
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Competitor Analysis</CardTitle>
            <CardDescription>
              See how you compare to other TPT sellers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              <Users className="mr-2 h-4 w-4" />
              Analyze Competitors
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Revenue Forecast</CardTitle>
            <CardDescription>
              Predict future earnings based on trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Forecast
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
