import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Lightbulb, 
  PenTool, 
  Calendar, 
  BarChart3, 
  TrendingUp,
  FileText,
  Clock,
  Plus
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { useAuth } from '../contexts/AuthContext'
import { formatDateTime } from '../lib/utils'

const DashboardPage = () => {
  const { user } = useAuth()
  const [recentActivity, setRecentActivity] = useState([])
  const [stats, setStats] = useState({
    totalIdeas: 0,
    draftsCreated: 0,
    postsScheduled: 0,
    engagement: 0
  })

  useEffect(() => {
    // Mock data for demonstration
    setStats({
      totalIdeas: 24,
      draftsCreated: 12,
      postsScheduled: 8,
      engagement: 15.3
    })

    setRecentActivity([
      {
        id: 1,
        type: 'idea',
        title: 'Generated 5 content ideas for "sustainable living"',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        type: 'draft',
        title: 'Created draft: "10 Easy Ways to Reduce Your Carbon Footprint"',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        type: 'schedule',
        title: 'Scheduled post for LinkedIn at 9:00 AM tomorrow',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
      }
    ])
  }, [])

  const quickActions = [
    {
      name: 'Generate Ideas',
      description: 'Create new content ideas with AI',
      icon: Lightbulb,
      href: '/ideation',
      color: 'text-yellow-600'
    },
    {
      name: 'Draft Content',
      description: 'Write your next post',
      icon: PenTool,
      href: '/drafting',
      color: 'text-blue-600'
    },
    {
      name: 'Schedule Posts',
      description: 'Plan your content calendar',
      icon: Calendar,
      href: '/scheduler',
      color: 'text-green-600'
    }
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'idea':
        return <Lightbulb className="h-4 w-4 text-yellow-600" />
      case 'draft':
        return <PenTool className="h-4 w-4 text-blue-600" />
      case 'schedule':
        return <Calendar className="h-4 w-4 text-green-600" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back!</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your content today.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Link to="/ideation">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Content
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Content Ideas</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalIdeas}</div>
            <p className="text-xs text-muted-foreground">
              +4 from last week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drafts Created</CardTitle>
            <PenTool className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.draftsCreated}</div>
            <p className="text-xs text-muted-foreground">
              +2 from last week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Posts Scheduled</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.postsScheduled}</div>
            <p className="text-xs text-muted-foreground">
              +1 from last week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.engagement}%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Jump right into creating amazing content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Link
                  key={action.name}
                  to={action.href}
                  className="flex items-center p-4 rounded-lg border hover:bg-accent/5 transition-colors"
                >
                  <div className={`p-2 rounded-lg bg-accent/10 ${action.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="font-medium">{action.name}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </Link>
              )
            })}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest content creation activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No recent activity</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Start creating content to see your activity here
                  </p>
                </div>
              ) : (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="mt-1">{getActivityIcon(activity.type)}</div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage