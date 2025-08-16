"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sparkles,
  Target,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Loader2,
  Copy,
  Save,
} from "lucide-react"
import { generateSEOScore } from "@/lib/utils"

interface SEOOptimizerProps {
  product: any
}

export function SEOOptimizer({ product }: SEOOptimizerProps) {
  const [activeTab, setActiveTab] = useState("optimize")
  const [isGenerating, setIsGenerating] = useState(false)
  const [optimizedTitle, setOptimizedTitle] = useState(product.title)
  const [optimizedDescription, setOptimizedDescription] = useState(
    product.description
  )
  const [targetKeywords, setTargetKeywords] = useState(
    product.keywords.join(", ")
  )
  const [tone, setTone] = useState<
    "professional" | "friendly" | "enthusiastic" | "educational"
  >("professional")
  const [maxLength, setMaxLength] = useState(160)
  const [seoScore, setSeoScore] = useState(product.seo_score)
  const [generatedSuggestions, setGeneratedSuggestions] = useState<string[]>([])

  const handleGenerateOptimization = async () => {
    setIsGenerating(true)

    try {
      // Simulate AI generation - replace with actual OpenAI API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock AI-generated content
      const mockOptimizedTitle = `Best ${product.keywords[0]} for ${product.keywords[1]} - ${product.title}`
      const mockOptimizedDescription = `Comprehensive ${product.keywords[0]} resource featuring engaging activities, worksheets, and lesson plans. Perfect for ${product.keywords[1]} teachers looking for high-quality, ready-to-use materials. Includes differentiated instruction and assessment tools.`

      setOptimizedTitle(mockOptimizedTitle)
      setOptimizedDescription(mockOptimizedDescription)

      // Calculate new SEO score
      const newScore = generateSEOScore(
        mockOptimizedTitle,
        mockOptimizedDescription,
        targetKeywords.split(",").map((k: string) => k.trim())
      )
      setSeoScore(newScore)

      // Generate keyword suggestions
      setGeneratedSuggestions([
        `${product.keywords[0]} activities`,
        `${product.keywords[1]} worksheets`,
        `${product.keywords[0]} lesson plans`,
        `${product.keywords[1]} resources`,
      ])
    } catch (error) {
      console.error("Generation failed:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveVersion = async () => {
    // TODO: Save as new product version
    console.log("Saving optimized version:", {
      title: optimizedTitle,
      description: optimizedDescription,
      keywords: targetKeywords.split(",").map((k: string) => k.trim()),
      seo_score: seoScore,
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getSEOScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getSEOScoreBadge = (score: number) => {
    if (score >= 80) return "bg-green-100 text-green-800"
    if (score >= 60) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <div className="space-y-6">
      {/* Current Product Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="mr-2 h-5 w-5" />
            Current Product
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Current Title</Label>
              <p className="text-sm text-muted-foreground mt-1">
                {product.title}
              </p>
            </div>
            <div>
              <Label className="text-sm font-medium">Current Description</Label>
              <p className="text-sm text-muted-foreground mt-1">
                {product.description}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Current Keywords</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {product.keywords.map((keyword: string) => (
                    <Badge
                      key={keyword}
                      variant="secondary"
                      className="text-xs"
                    >
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </div>
              <Badge className={getSEOScoreBadge(product.seo_score)}>
                {product.seo_score}/100
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optimization Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Optimization Settings</CardTitle>
          <CardDescription>
            Configure how you want to optimize your content
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="tone">Tone</Label>
              <select
                id="tone"
                value={tone}
                onChange={(e) => setTone(e.target.value as any)}
                className="w-full px-3 py-2 border rounded-md text-sm mt-1"
              >
                <option value="professional">Professional</option>
                <option value="friendly">Friendly</option>
                <option value="enthusiastic">Enthusiastic</option>
                <option value="educational">Educational</option>
              </select>
            </div>
            <div>
              <Label htmlFor="maxLength">Max Description Length</Label>
              <Input
                id="maxLength"
                type="number"
                value={maxLength}
                onChange={(e) => setMaxLength(Number(e.target.value))}
                min={100}
                max={200}
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="keywords">Target Keywords</Label>
            <Textarea
              id="keywords"
              value={targetKeywords}
              onChange={(e) => setTargetKeywords(e.target.value)}
              placeholder="Enter target keywords, separated by commas"
              rows={2}
              className="mt-1"
            />
          </div>

          <Button
            onClick={handleGenerateOptimization}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Optimization...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate AI Optimization
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Optimized Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Optimized Content</span>
            <Badge className={getSEOScoreBadge(seoScore)}>{seoScore}/100</Badge>
          </CardTitle>
          <CardDescription>
            AI-optimized title and description for better SEO
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Optimized Title</Label>
            <div className="flex items-center gap-2 mt-1">
              <Input
                value={optimizedTitle}
                onChange={(e) => setOptimizedTitle(e.target.value)}
                className="font-medium"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => copyToClipboard(optimizedTitle)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Length: {optimizedTitle.length} characters
            </p>
          </div>

          <div>
            <Label className="text-sm font-medium">Optimized Description</Label>
            <div className="flex items-start gap-2 mt-1">
              <Textarea
                value={optimizedDescription}
                onChange={(e) => setOptimizedDescription(e.target.value)}
                rows={4}
                className="flex-1"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => copyToClipboard(optimizedDescription)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Length: {optimizedDescription.length} characters
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSaveVersion} className="flex-1">
              <Save className="mr-2 h-4 w-4" />
              Save as New Version
            </Button>
            <Button variant="outline" className="flex-1">
              <Copy className="mr-2 h-4 w-4" />
              Copy All Content
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Keyword Suggestions */}
      {generatedSuggestions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Keyword Suggestions</CardTitle>
            <CardDescription>
              AI-generated keyword ideas to expand your reach
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {generatedSuggestions.map((suggestion, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10"
                >
                  {suggestion}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* SEO Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>SEO Checklist</CardTitle>
          <CardDescription>Track your optimization progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              {optimizedTitle.length >= 50 && optimizedTitle.length <= 60 ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-yellow-600" />
              )}
              <span className="text-sm">
                Title length: {optimizedTitle.length}/60 characters
              </span>
            </div>

            <div className="flex items-center space-x-2">
              {optimizedDescription.length >= 150 &&
              optimizedDescription.length <= 160 ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-yellow-600" />
              )}
              <span className="text-sm">
                Description length: {optimizedDescription.length}/160 characters
              </span>
            </div>

            <div className="flex items-center space-x-2">
              {targetKeywords
                .split(",")
                .some((keyword: string) =>
                  optimizedTitle
                    .toLowerCase()
                    .includes(keyword.trim().toLowerCase())
                ) ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-yellow-600" />
              )}
              <span className="text-sm">Primary keyword in title</span>
            </div>

            <div className="flex items-center space-x-2">
              {seoScore >= 80 ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-yellow-600" />
              )}
              <span className="text-sm">SEO score: {seoScore}/100</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
