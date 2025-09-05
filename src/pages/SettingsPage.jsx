import { useState } from 'react'
import { Settings, User, Bell, CreditCard, Key, Shield } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { useToast } from '../components/ui/use-toast'
import { useAuth } from '../contexts/AuthContext'

const SettingsPage = () => {
  const { user } = useAuth()
  const { toast } = useToast()
  
  const [profile, setProfile] = useState({
    name: '',
    email: user?.email || '',
    company: '',
    bio: ''
  })
  
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReport: true,
    marketingEmails: false
  })

  const [apiSettings, setApiSettings] = useState({
    openaiKey: '',
    stripeKey: ''
  })

  const handleSaveProfile = () => {
    // In a real app, this would update the user profile in the database
    toast({
      title: "Profile updated!",
      description: "Your profile information has been saved.",
    })
  }

  const handleSaveNotifications = () => {
    // In a real app, this would update notification preferences
    toast({
      title: "Preferences saved!",
      description: "Your notification preferences have been updated.",
    })
  }

  const handleSaveApiSettings = () => {
    // In a real app, this would securely store API keys
    toast({
      title: "API settings saved!",
      description: "Your API configuration has been updated.",
    })
  }

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      features: ['10 AI generations', '5 scheduled posts', 'Basic templates'],
      current: true
    },
    {
      name: 'Pro',
      price: '$19',
      features: ['Unlimited AI generations', 'Unlimited posts', 'Advanced analytics'],
      current: false
    },
    {
      name: 'Teams',
      price: '$49',
      features: ['Everything in Pro', 'Team collaboration', 'Priority support'],
      current: false
    }
  ]

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-gray-100 rounded-lg">
          <Settings className="h-6 w-6 text-gray-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account preferences and configurations
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Profile Information</span>
            </CardTitle>
            <CardDescription>
              Update your personal information and profile details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  disabled
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                placeholder="Your company name"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Input
                id="bio"
                placeholder="Tell us about yourself"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              />
            </div>
            
            <Button onClick={handleSaveProfile}>Save Profile</Button>
          </CardContent>
        </Card>

        {/* Subscription */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Subscription Plan</span>
            </CardTitle>
            <CardDescription>
              Manage your subscription and billing information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subscriptionPlans.map((plan) => (
                <div 
                  key={plan.name}
                  className={`p-4 border rounded-lg ${plan.current ? 'border-accent bg-accent/5' : 'border-border'}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{plan.name}</h3>
                    {plan.current && (
                      <span className="text-xs bg-accent text-white px-2 py-1 rounded">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-2xl font-bold mb-3">{plan.price}</div>
                  <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                    {plan.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                  <Button 
                    variant={plan.current ? 'outline' : 'default'}
                    className="w-full"
                    disabled={plan.current}
                  >
                    {plan.current ? 'Current Plan' : 'Upgrade'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <span>Notifications</span>
            </CardTitle>
            <CardDescription>
              Configure how you want to receive notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      {key === 'emailNotifications' && 'Receive email notifications for important updates'}
                      {key === 'pushNotifications' && 'Get push notifications in your browser'}
                      {key === 'weeklyReport' && 'Receive weekly performance reports'}
                      {key === 'marketingEmails' && 'Get updates about new features and tips'}
                    </p>
                  </div>
                  <Button
                    variant={value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setNotifications({ ...notifications, [key]: !value })}
                  >
                    {value ? 'Enabled' : 'Disabled'}
                  </Button>
                </div>
              ))}
            </div>
            <Button onClick={handleSaveNotifications}>Save Preferences</Button>
          </CardContent>
        </Card>

        {/* API Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Key className="h-5 w-5" />
              <span>API Configuration</span>
            </CardTitle>
            <CardDescription>
              Configure your API keys for enhanced functionality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="openaiKey">OpenAI API Key</Label>
                <Input
                  id="openaiKey"
                  type="password"
                  placeholder="sk-..."
                  value={apiSettings.openaiKey}
                  onChange={(e) => setApiSettings({ ...apiSettings, openaiKey: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  Required for AI content generation features
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="stripeKey">Stripe API Key</Label>
                <Input
                  id="stripeKey"
                  type="password"
                  placeholder="sk_..."
                  value={apiSettings.stripeKey}
                  onChange={(e) => setApiSettings({ ...apiSettings, stripeKey: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  Required for subscription management
                </p>
              </div>
            </div>
            <Button onClick={handleSaveApiSettings}>Save API Settings</Button>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Security</span>
            </CardTitle>
            <CardDescription>
              Manage your account security and privacy settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Change Password</Label>
                <p className="text-xs text-muted-foreground">
                  Update your account password
                </p>
              </div>
              <Button variant="outline">Change Password</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Two-Factor Authentication</Label>
                <p className="text-xs text-muted-foreground">
                  Add an extra layer of security to your account
                </p>
              </div>
              <Button variant="outline">Enable 2FA</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium">Delete Account</Label>
                <p className="text-xs text-muted-foreground">
                  Permanently delete your account and all data
                </p>
              </div>
              <Button variant="destructive">Delete Account</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default SettingsPage