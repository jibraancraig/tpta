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
import {
  Share2,
  Instagram,
  Facebook,
  Sparkles,
  Calendar,
  Clock,
  Loader2,
  Copy,
  Download,
} from "lucide-react"

// Mock data - will be replaced with real API calls
const mockProducts = [
  {
    id: "1",
    title: "Math Centers for Elementary Students",
    description: "Engaging math activities for grades K-5",
  },
  {
    id: "2",
    title: "Reading Comprehension Worksheets",
    description: "Comprehensive reading practice for middle school",
  },
]

const mockSocialPosts = [
  {
    id: "1",
    network: "pinterest",
    title: "Math Centers for Elementary Students",
    body: "Transform your math lessons with these engaging centers! Perfect for K-5 classrooms.",
    scheduled_for: "2024-01-20T10:00:00Z",
    status: "queued",
  },
  {
    id: "2",
    network: "instagram",
    title: "",
    body: "📚 Reading comprehension made easy! These worksheets are perfect for middle school students. #teacherspayteachers #reading #education",
    scheduled_for: "2024-01-21T14:00:00Z",
    status: "queued",
  },
]

export default function SocialPage() {
  const [selectedProduct, setSelectedProduct] = useState("")
  const [network, setNetwork] = useState<
    "pinterest" | "instagram" | "facebook"
  >("pinterest")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<any>(null)
  const [scheduledPosts, setScheduledPosts] = useState(mockSocialPosts)

  const handleGenerateContent = async () => {
    if (!selectedProduct) return

    setIsGenerating(true)

    try {
      // Simulate AI generation - replace with actual OpenAI API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const product = mockProducts.find((p) => p.id === selectedProduct)
      if (!product) return

      const mockGenerated = {
        pinterest: {
          title: `${product.title} - Perfect for Teachers!`,
          description: `Discover this amazing ${product.title.toLowerCase()} resource. ${
            product.description
          } Ideal for busy teachers looking for quality materials.`,
          hashtags: [
            "#teacherspayteachers",
            "#education",
            "#teaching",
            "#resources",
          ],
        },
        instagram: {
          caption: `📚 ${product.title}\n\n${product.description}\n\n✨ Perfect for busy teachers\n🎯 Ready-to-use materials\n💡 Save time and engage students\n\n#teacherspayteachers #education #teaching #resources #teacherlife`,
          hashtags: [
            "#teacherspayteachers",
            "#education",
            "#teaching",
            "#resources",
            "#teacherlife",
          ],
        },
        facebook: {
          title: product.title,
          description: `${product.description} This comprehensive resource is designed to make teaching easier and more effective. Perfect for educators who want to provide engaging, high-quality content to their students.`,
          hashtags: [
            "#teacherspayteachers",
            "#education",
            "#teaching",
            "#resources",
          ],
        },
      }

      setGeneratedContent(mockGenerated[network])
    } catch (error) {
      console.error("Generation failed:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getNetworkIcon = (network: string) => {
    switch (network) {
      case "pinterest":
        return <Share2 className="h-4 w-4" />
      case "instagram":
        return <Instagram className="h-4 w-4" />
      case "facebook":
        return <Facebook className="h-4 w-4" />
      default:
        return <Share2 className="h-4 w-4" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "queued":
        return "bg-blue-100 text-blue-800"
      case "sent":
        return "bg-green-100 text-green-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Social Content Generator</h1>
        <p className="text-muted-foreground">
          Create engaging social media content for your TPT products
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Content Generator */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Generate Content</CardTitle>
              <CardDescription>
                Create Pinterest pins and social media posts for your products
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="product">Select Product</Label>
                <select
                  id="product"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md text-sm mt-1"
                >
                  <option value="">Choose a product...</option>
                  {mockProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="network">Social Network</Label>
                <div className="flex gap-2 mt-1">
                  <Button
                    variant={network === "pinterest" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setNetwork("pinterest")}
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Pinterest
                  </Button>
                  <Button
                    variant={network === "instagram" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setNetwork("instagram")}
                  >
                    <Instagram className="mr-2 h-4 w-4" />
                    Instagram
                  </Button>
                  <Button
                    variant={network === "facebook" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setNetwork("facebook")}
                  >
                    <Facebook className="mr-2 h-4 w-4" />
                    Facebook
                  </Button>
                </div>
              </div>

              <Button
                onClick={handleGenerateContent}
                disabled={!selectedProduct || isGenerating}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Content...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate{" "}
                    {network.charAt(0).toUpperCase() + network.slice(1)} Content
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Content */}
          {generatedContent && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {getNetworkIcon(network)}
                  <span className="ml-2">Generated Content</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {network === "pinterest" && (
                  <>
                    <div>
                      <Label className="text-sm font-medium">Pin Title</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Input value={generatedContent.title} readOnly />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            copyToClipboard(generatedContent.title)
                          }
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">
                        Pin Description
                      </Label>
                      <div className="flex items-start gap-2 mt-1">
                        <Textarea
                          value={generatedContent.description}
                          readOnly
                          rows={3}
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            copyToClipboard(generatedContent.description)
                          }
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </>
                )}

                {network === "instagram" && (
                  <div>
                    <Label className="text-sm font-medium">
                      Instagram Caption
                    </Label>
                    <div className="flex items-start gap-2 mt-1">
                      <Textarea
                        value={generatedContent.caption}
                        readOnly
                        rows={6}
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          copyToClipboard(generatedContent.caption)
                        }
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {network === "facebook" && (
                  <>
                    <div>
                      <Label className="text-sm font-medium">Post Title</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Input value={generatedContent.title} readOnly />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            copyToClipboard(generatedContent.title)
                          }
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">
                        Post Description
                      </Label>
                      <div className="flex items-start gap-2 mt-1">
                        <Textarea
                          value={generatedContent.description}
                          readOnly
                          rows={4}
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            copyToClipboard(generatedContent.description)
                          }
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <Label className="text-sm font-medium">Hashtags</Label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {generatedContent.hashtags.map(
                      (tag: string, index: number) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      )
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Post
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Save Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Scheduled Posts */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Posts</CardTitle>
              <CardDescription>
                Manage your upcoming social media posts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledPosts.map((post) => (
                  <div key={post.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getNetworkIcon(post.network)}
                        <Badge className={getStatusBadge(post.status)}>
                          {post.status}
                        </Badge>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(post.scheduled_for).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>
                            {new Date(post.scheduled_for).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {post.title && (
                        <h4 className="font-medium text-sm">{post.title}</h4>
                      )}
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {post.body}
                      </p>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ))}

                {scheduledPosts.length === 0 && (
                  <div className="text-center py-8">
                    <Share2 className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">
                      No scheduled posts
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Generate content and schedule it to appear here
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-between">
                <span>Connect Social Accounts</span>
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                <span>Content Calendar</span>
                <Calendar className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between">
                <span>Analytics</span>
                <Share2 className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
