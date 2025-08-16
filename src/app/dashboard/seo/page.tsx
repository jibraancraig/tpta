'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Sparkles, 
  Target, 
  TrendingUp, 
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'
import { SEOOptimizer } from '@/components/seo/SEOOptimizer'

// Mock data - will be replaced with real API calls
const mockProducts = [
  {
    id: '1',
    title: 'Math Centers for Elementary Students',
    description: 'Engaging math activities for grades K-5',
    seo_score: 85,
    keywords: ['math centers', 'elementary math', 'math activities']
  },
  {
    id: '2',
    title: 'Reading Comprehension Worksheets',
    description: 'Comprehensive reading practice for middle school',
    seo_score: 72,
    keywords: ['reading comprehension', 'middle school', 'worksheets']
  }
]

export default function SEOPage() {
  const searchParams = useSearchParams()
  const selectedProductId = searchParams.get('product')
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)

  useEffect(() => {
    if (selectedProductId) {
      const product = mockProducts.find(p => p.id === selectedProductId)
      setSelectedProduct(product)
    }
  }, [selectedProductId])

  useEffect(() => {
    const filtered = mockProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredProducts(filtered)
  }, [searchTerm])

  const getSEOScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getSEOScoreBadge = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800'
    if (score >= 60) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">SEO Optimizer</h1>
        <p className="text-muted-foreground">
          Use AI to optimize your product titles, descriptions, and keywords for better search rankings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Selection */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Select Product</CardTitle>
              <CardDescription>
                Choose a product to optimize
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm line-clamp-2">
                        {product.title}
                      </h4>
                      <Badge className={getSEOScoreBadge(product.seo_score)}>
                        {product.seo_score}/100
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {product.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1">
                      {product.keywords.slice(0, 3).map((keyword: string) => (
                        <Badge key={keyword} variant="secondary" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                      {product.keywords.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{product.keywords.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SEO Optimizer */}
        <div className="lg:col-span-2">
          {selectedProduct ? (
            <SEOOptimizer product={selectedProduct} />
          ) : (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <Target className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Select a Product</h3>
                <p className="text-muted-foreground">
                  Choose a product from the left to start optimizing its SEO
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* SEO Tips */}
      <Card>
        <CardHeader>
          <CardTitle>SEO Best Practices</CardTitle>
          <CardDescription>
            Follow these guidelines to improve your TPT product rankings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                Title Optimization
              </h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Keep titles between 50-60 characters</li>
                <li>• Include primary keywords near the beginning</li>
                <li>• Use descriptive, benefit-focused language</li>
                <li>• Avoid keyword stuffing</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                Description Optimization
              </h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Aim for 150-160 characters</li>
                <li>• Include target keywords naturally</li>
                <li>• Highlight key benefits and features</li>
                <li>• Use bullet points for readability</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                Keyword Strategy
              </h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Research long-tail keywords</li>
                <li>• Include grade level and subject terms</li>
                <li>• Use seasonal and trending keywords</li>
                <li>• Monitor competitor keywords</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium flex items-center">
                <AlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
                Common Mistakes
              </h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Over-optimizing with too many keywords</li>
                <li>• Ignoring user intent and search behavior</li>
                <li>• Not updating content regularly</li>
                <li>• Copying competitor content</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
