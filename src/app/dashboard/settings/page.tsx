'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Settings, 
  CreditCard, 
  Building2, 
  Link,
  CheckCircle,
  AlertCircle,
  Plus,
  Trash2
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function SettingsPage() {
  const { workspace } = useAuth()
  const [workspaceName, setWorkspaceName] = useState(workspace?.name || '')
  const [isSaving, setIsSaving] = useState(false)

  // Mock data - will be replaced with real API calls
  const mockIntegrations = [
    {
      id: '1',
      kind: 'tpt',
      name: 'Teachers Pay Teachers',
      connected: true,
      lastSync: '2024-01-15'
    },
    {
      id: '2',
      kind: 'buffer',
      name: 'Buffer',
      connected: false,
      lastSync: null
    }
  ]

  const mockSubscription = {
    plan: 'free',
    status: 'active',
    nextBilling: '2024-02-15',
    limits: {
      tracked_keywords: 50,
      ai_tokens: 20000,
      products: 100
    },
    usage: {
      tracked_keywords: 12,
      ai_tokens: 8500,
      products: 12
    }
  }

  const handleSaveWorkspace = async () => {
    setIsSaving(true)
    // TODO: Call API to update workspace
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case 'pro': return 'bg-purple-100 text-purple-800'
      case 'starter': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.round((used / limit) * 100)
  }

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600'
    if (percentage >= 75) return 'text-yellow-600'
    return 'text-green-600'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your workspace, billing, and integrations
        </p>
      </div>

      <Tabs defaultValue="workspace" className="space-y-6">
        <TabsList>
          <TabsTrigger value="workspace">Workspace</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="workspace" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="mr-2 h-5 w-5" />
                Workspace Settings
              </CardTitle>
              <CardDescription>
                Manage your workspace information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workspaceName">Workspace Name</Label>
                <Input
                  id="workspaceName"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Badge className={getPlanBadge(mockSubscription.plan)}>
                  {mockSubscription.plan.charAt(0).toUpperCase() + mockSubscription.plan.slice(1)} Plan
                </Badge>
                <Badge variant="outline">
                  {mockSubscription.status}
                </Badge>
              </div>

              <Button onClick={handleSaveWorkspace} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage Limits</CardTitle>
              <CardDescription>
                Current usage against your plan limits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Tracked Keywords</span>
                  <span className="text-sm text-muted-foreground">
                    {mockSubscription.usage.tracked_keywords} / {mockSubscription.limits.tracked_keywords}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`bg-primary h-2 rounded-full ${getUsageColor(getUsagePercentage(mockSubscription.usage.tracked_keywords, mockSubscription.limits.tracked_keywords))}`}
                    style={{ width: `${getUsagePercentage(mockSubscription.usage.tracked_keywords, mockSubscription.limits.tracked_keywords)}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">AI Tokens</span>
                  <span className="text-sm text-muted-foreground">
                    {mockSubscription.usage.ai_tokens.toLocaleString()} / {mockSubscription.limits.ai_tokens.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`bg-primary h-2 rounded-full ${getUsageColor(getUsagePercentage(mockSubscription.usage.ai_tokens, mockSubscription.limits.ai_tokens))}`}
                    style={{ width: `${getUsagePercentage(mockSubscription.usage.ai_tokens, mockSubscription.limits.ai_tokens)}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Products</span>
                  <span className="text-sm text-muted-foreground">
                    {mockSubscription.usage.products} / {mockSubscription.limits.products}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`bg-primary h-2 rounded-full ${getUsageColor(getUsagePercentage(mockSubscription.usage.products, mockSubscription.limits.products))}`}
                    style={{ width: `${getUsagePercentage(mockSubscription.usage.products, mockSubscription.limits.products)}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="mr-2 h-5 w-5" />
                Subscription & Billing
              </CardTitle>
              <CardDescription>
                Manage your subscription and payment methods
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Current Plan</h4>
                  <p className="text-sm text-muted-foreground">
                    {mockSubscription.plan.charAt(0).toUpperCase() + mockSubscription.plan.slice(1)} Plan
                  </p>
                </div>
                <Badge className={getPlanBadge(mockSubscription.plan)}>
                  {mockSubscription.plan.charAt(0).toUpperCase() + mockSubscription.plan.slice(1)}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium text-sm">Next Billing</h4>
                  <p className="text-sm text-muted-foreground">
                    {mockSubscription.nextBilling}
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium text-sm">Status</h4>
                  <p className="text-sm text-muted-foreground capitalize">
                    {mockSubscription.status}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button>
                  Upgrade Plan
                </Button>
                <Button variant="outline">
                  Manage Billing
                </Button>
                <Button variant="outline">
                  View Invoices
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Plans</CardTitle>
              <CardDescription>
                Choose the plan that best fits your needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border rounded-lg p-4">
                  <h4 className="font-medium">Free</h4>
                  <p className="text-2xl font-bold">$0<span className="text-sm font-normal">/month</span></p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>• 50 tracked keywords</li>
                    <li>• 20,000 AI tokens</li>
                    <li>• 100 products</li>
                    <li>• Basic analytics</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4 bg-primary/5 border-primary">
                  <h4 className="font-medium">Starter</h4>
                  <p className="text-2xl font-bold">$29<span className="text-sm font-normal">/month</span></p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>• 200 tracked keywords</li>
                    <li>• 100,000 AI tokens</li>
                    <li>• 500 products</li>
                    <li>• Advanced analytics</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-4">
                  <h4 className="font-medium">Pro</h4>
                  <p className="text-2xl font-bold">$79<span className="text-sm font-normal">/month</span></p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>• Unlimited keywords</li>
                    <li>• Unlimited AI tokens</li>
                    <li>• Unlimited products</li>
                    <li>• Priority support</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Link className="mr-2 h-5 w-5" />
                Connected Integrations
              </CardTitle>
              <CardDescription>
                Manage your third-party service connections
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockIntegrations.map((integration) => (
                  <div key={integration.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Link className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{integration.name}</h4>
                        <div className="flex items-center space-x-2">
                          {integration.connected ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm text-green-600">Connected</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-4 w-4 text-yellow-600" />
                              <span className="text-sm text-yellow-600">Not Connected</span>
                            </>
                          )}
                          {integration.lastSync && (
                            <span className="text-xs text-muted-foreground">
                              Last sync: {integration.lastSync}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {integration.connected ? (
                        <Button variant="outline" size="sm">
                          Disconnect
                        </Button>
                      ) : (
                        <Button size="sm">
                          Connect
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        Settings
                      </Button>
                    </div>
                  </div>
                ))}

                <Button variant="outline" className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Integration
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Integrations</CardTitle>
              <CardDescription>
                Connect with popular services to enhance your workflow
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Teachers Pay Teachers</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Sync your products and sales data automatically
                  </p>
                  <Button size="sm">Connect</Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Buffer</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Schedule and manage social media posts
                  </p>
                  <Button size="sm">Connect</Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">Pinterest</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Automatically pin your products
                  </p>
                  <Button size="sm">Connect</Button>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium">MailerLite</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Send email campaigns to your audience
                  </p>
                  <Button size="sm">Connect</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
