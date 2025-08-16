'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search, Filter, Download, Package } from 'lucide-react'
import Link from 'next/link'
import { ImportProductsModal } from '@/components/products/ImportProductsModal'

// Mock data - will be replaced with real API calls
const mockProducts = [
  {
    id: '1',
    title: 'Math Centers for Elementary Students',
    description: 'Engaging math activities for grades K-5',
    price: 4.99,
    subject: 'Math',
    grade: 'K-5',
    format: 'PDF',
    seo_score: 85,
    created_at: '2024-01-15'
  },
  {
    id: '2',
    title: 'Reading Comprehension Worksheets',
    description: 'Comprehensive reading practice for middle school',
    price: 3.99,
    subject: 'Reading',
    grade: '6-8',
    format: 'PDF',
    seo_score: 72,
    created_at: '2024-01-10'
  }
]

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showImportModal, setShowImportModal] = useState(false)
  const [filterSubject, setFilterSubject] = useState('')
  const [filterGrade, setFilterGrade] = useState('')

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = !filterSubject || product.subject === filterSubject
    const matchesGrade = !filterGrade || product.grade === filterGrade
    
    return matchesSearch && matchesSubject && matchesGrade
  })

  const subjects = ['Math', 'Reading', 'Science', 'Social Studies', 'Writing']
  const grades = ['K-2', '3-5', '6-8', '9-12']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground">
            Manage and optimize your TPT products
          </p>
        </div>
        <Button onClick={() => setShowImportModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Import Products
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="">All Subjects</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
              
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="">All Grades</option>
                {grades.map(grade => (
                  <option key={grade} value={grade}>{grade}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg line-clamp-2">{product.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {product.description}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">
                    ${product.price}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {product.format}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded">
                    {product.subject}
                  </span>
                  <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded">
                    {product.grade}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">SEO Score</div>
                  <div className={`text-lg font-bold ${
                    product.seo_score >= 80 ? 'text-green-600' :
                    product.seo_score >= 60 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {product.seo_score}/100
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" asChild>
                  <Link href={`/dashboard/products/${product.id}`}>
                    View Details
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/dashboard/seo?product=${product.id}`}>
                    Optimize
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || filterSubject || filterGrade 
                ? 'Try adjusting your filters or search terms'
                : 'Get started by importing your first product'
              }
            </p>
            {!searchTerm && !filterSubject && !filterGrade && (
              <Button onClick={() => setShowImportModal(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Import Products
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <ImportProductsModal 
        open={showImportModal} 
        onClose={() => setShowImportModal(false)} 
      />
    </div>
  )
}
