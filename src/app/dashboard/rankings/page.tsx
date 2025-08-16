'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Plus,
  Search,
  RefreshCw,
  AlertTriangle
} from 'lucide-react'

// Mock data - will be replaced with real API calls
const mockRankings = [
  {
    id: '1',
    keyword: 'math centers',
    product: 'Math Centers for Elementary Students',
    currentPosition: 8,
    previousPosition: 15,
    change: 7,
    market: 'TPT',
    lastChecked: '2024-01-15'
  },
  {
    id: '2',
    keyword: 'elementary math',
    product: 'Math Centers for Elementary Students',
    currentPosition: 12,
    previousPosition: 12,
    change: 0,
    market: 'TPT',
    lastChecked: '2024-01-15'
  },
  {
    id: '3',
    keyword: 'reading comprehension',
    product: 'Reading Comprehension Worksheets',
    currentPosition: 25,
    previousPosition: 18,
    change: -7,
    market: 'TPT',
    lastChecked: '2024-01-15'
  }
]

export default function RankingsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterProduct, setFilterProduct] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)

  const filteredRankings = mockRankings.filter(ranking => {
    const matchesSearch = ranking.keyword.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ranking.product.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesProduct = !filterProduct || ranking.product === filterProduct
    
    return matchesSearch && matchesProduct
  })

  const handleRefreshRankings = async () => {
    setIsRefreshing(true)
    // TODO: Call API to refresh rankings
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  const getPositionChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-gray-400" />
  }

  const getPositionChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600'
    if (change < 0) return 'text-red-600'
    return 'text-gray-500'
  }

  const getPositionBadge = (position: number) => {
    if (position <= 10) return 'bg-green-100 text-green-800'
    if (position <= 25) return 'bg-yellow-100 text-yellow-800'
    if (position <= 50) return 'bg-orange-100 text-orange-800'
    return 'bg-red-100 text-red-800'
  }

  const products = [...new Set(mockRankings.map(r => r.product))]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Keyword Rankings</h1>
          <p className="text-muted-foreground">
            Track your product positions for target keywords
          </p>
        </div>
        <Button onClick={handleRefreshRankings} disabled={isRefreshing}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh Rankings
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search keywords or products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <select
                value={filterProduct}
                onChange={(e) => setFilterProduct(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="">All Products</option>
                {products.map(product => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rankings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Current Rankings</CardTitle>
          <CardDescription>
            Monitor your keyword positions and track changes over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Keyword</th>
                  <th className="text-left py-3 px-4 font-medium">Product</th>
                  <th className="text-left py-3 px-4 font-medium">Position</th>
                  <th className="text-left py-3 px-4 font-medium">Change</th>
                  <th className="text-left py-3 px-4 font-medium">Market</th>
                  <th className="text-left py-3 px-4 font-medium">Last Checked</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRankings.map((ranking) => (
                  <tr key={ranking.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <span className="font-medium">{ranking.keyword}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-muted-foreground">
                        {ranking.product}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={getPositionBadge(ranking.currentPosition)}>
                        #{ranking.currentPosition}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        {getPositionChangeIcon(ranking.change)}
                        <span className={`text-sm font-medium ${getPositionChangeColor(ranking.change)}`}>
                          {ranking.change > 0 ? `+${ranking.change}` : ranking.change}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{ranking.market}</Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {ranking.lastChecked}
                    </td>
                    <td className="py-3 px-4">
                      {ranking.change < -10 && (
                        <Badge variant="destructive" className="text-xs">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          Alert
                        </Badge>
                      )}
                      {ranking.currentPosition > 50 && (
                        <Badge variant="destructive" className="text-xs">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          Out of Top 50
                        </Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredRankings.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No rankings found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || filterProduct 
                  ? 'Try adjusting your filters or search terms'
                  : 'Start tracking keywords to see your rankings here'
                }
              </p>
              {!searchTerm && !filterProduct && (
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Keywords to Track
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Keywords</CardTitle>
            <CardDescription>
              Track new keywords for your products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Keywords
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Ranking Alerts</CardTitle>
            <CardDescription>
              Get notified of significant position changes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              Configure Alerts
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Export Data</CardTitle>
            <CardDescription>
              Download ranking reports and analytics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              Export Rankings
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Ranking Insights</CardTitle>
          <CardDescription>
            Key metrics and trends from your keyword tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-sm text-muted-foreground">Keywords in Top 10</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">15</div>
              <div className="text-sm text-muted-foreground">Keywords in Top 25</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">+12</div>
              <div className="text-sm text-muted-foreground">Total Position Gains</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">3</div>
              <div className="text-sm text-muted-foreground">Keywords Dropped</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
