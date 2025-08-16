'use client'

import { useState, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Upload, FileText, Plus, X } from 'lucide-react'

interface ImportProductsModalProps {
  open: boolean
  onClose: () => void
}

interface ProductData {
  title: string
  description: string
  price: string
  subject: string
  grade: string
  format: string
  tags: string
}

export function ImportProductsModal({ open, onClose }: ImportProductsModalProps) {
  const [activeTab, setActiveTab] = useState('csv')
  const [csvData, setCsvData] = useState('')
  const [manualProducts, setManualProducts] = useState<ProductData[]>([
    { title: '', description: '', price: '', subject: '', grade: '', format: '', tags: '' }
  ])
  const [isImporting, setIsImporting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!open) return null

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const text = e.target?.result as string
        setCsvData(text)
      }
      reader.readAsText(file)
    }
  }

  const addManualProduct = () => {
    setManualProducts([...manualProducts, { title: '', description: '', price: '', subject: '', grade: '', format: '', tags: '' }])
  }

  const removeManualProduct = (index: number) => {
    if (manualProducts.length > 1) {
      setManualProducts(manualProducts.filter((_, i) => i !== index))
    }
  }

  const updateManualProduct = (index: number, field: keyof ProductData, value: string) => {
    const updated = [...manualProducts]
    updated[index][field] = value
    setManualProducts(updated)
  }

  const handleImport = async () => {
    setIsImporting(true)
    
    try {
      if (activeTab === 'csv') {
        // Parse CSV and import
        const lines = csvData.trim().split('\n')
        const headers = lines[0].split(',').map(h => h.trim())
        const products = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim())
          const product: any = {}
          headers.forEach((header, index) => {
            product[header] = values[index] || ''
          })
          return product
        })
        
        // TODO: Call API to import products
        console.log('Importing CSV products:', products)
      } else {
        // Import manual products
        const validProducts = manualProducts.filter(p => p.title && p.description)
        
        // TODO: Call API to import products
        console.log('Importing manual products:', validProducts)
      }
      
      // Close modal and refresh
      onClose()
      // TODO: Refresh products list
    } catch (error) {
      console.error('Import failed:', error)
    } finally {
      setIsImporting(false)
    }
  }

  const isValid = activeTab === 'csv' 
    ? csvData.trim().length > 0 
    : manualProducts.some(p => p.title && p.description)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-background rounded-lg shadow-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Import Products</h2>
              <p className="text-muted-foreground">
                Import your TPT products to start optimizing them
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="csv">CSV Upload</TabsTrigger>
              <TabsTrigger value="manual">Manual Entry</TabsTrigger>
            </TabsList>

            <TabsContent value="csv" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Upload CSV File</CardTitle>
                  <CardDescription>
                    Upload a CSV file with your product data. Include columns for: title, description, price, subject, grade, format, tags
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop your CSV file here, or click to browse
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Choose File
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".csv"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                  
                  {csvData && (
                    <div>
                      <Label>CSV Preview</Label>
                      <Textarea
                        value={csvData}
                        onChange={(e) => setCsvData(e.target.value)}
                        placeholder="Paste CSV data here..."
                        rows={6}
                        className="font-mono text-sm"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="manual" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Manual Product Entry</CardTitle>
                  <CardDescription>
                    Add your products one by one
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {manualProducts.map((product, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">Product {index + 1}</h4>
                        {manualProducts.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeManualProduct(index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor={`title-${index}`}>Title *</Label>
                          <Input
                            id={`title-${index}`}
                            value={product.title}
                            onChange={(e) => updateManualProduct(index, 'title', e.target.value)}
                            placeholder="Product title"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`price-${index}`}>Price</Label>
                          <Input
                            id={`price-${index}`}
                            value={product.price}
                            onChange={(e) => updateManualProduct(index, 'price', e.target.value)}
                            placeholder="0.00"
                            type="number"
                            step="0.01"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor={`description-${index}`}>Description *</Label>
                        <Textarea
                          id={`description-${index}`}
                          value={product.description}
                          onChange={(e) => updateManualProduct(index, 'description', e.target.value)}
                          placeholder="Product description"
                          rows={3}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`subject-${index}`}>Subject</Label>
                          <Input
                            id={`subject-${index}`}
                            value={product.subject}
                            onChange={(e) => updateManualProduct(index, 'subject', e.target.value)}
                            placeholder="Math, Reading, etc."
                          />
                        </div>
                        <div>
                          <Label htmlFor={`grade-${index}`}>Grade</Label>
                          <Input
                            id={`grade-${index}`}
                            value={product.grade}
                            onChange={(e) => updateManualProduct(index, 'grade', e.target.value)}
                            placeholder="K-5, 6-8, etc."
                          />
                        </div>
                        <div>
                          <Label htmlFor={`format-${index}`}>Format</Label>
                          <Input
                            id={`format-${index}`}
                            value={product.format}
                            onChange={(e) => updateManualProduct(index, 'format', e.target.value)}
                            placeholder="PDF, Google Slides, etc."
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor={`tags-${index}`}>Tags</Label>
                        <Input
                          id={`tags-${index}`}
                          value={product.tags}
                          onChange={(e) => updateManualProduct(index, 'tags', e.target.value)}
                          placeholder="comma-separated tags"
                        />
                      </div>
                    </div>
                  ))}
                  
                  <Button variant="outline" onClick={addManualProduct} className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Another Product
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end space-x-2 mt-6">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleImport} 
              disabled={!isValid || isImporting}
            >
              {isImporting ? 'Importing...' : 'Import Products'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
