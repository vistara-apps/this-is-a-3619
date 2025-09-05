import { useState } from 'react'
import { 
  Calendar, 
  Clock, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle,
  AlertCircle,
  Share
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog'
import { useToast } from '../components/ui/use-toast'
import { formatDateTime } from '../lib/utils'

const SchedulerPage = () => {
  const [scheduledPosts, setScheduledPosts] = useState([
    {
      id: 1,
      title: "10 Productivity Tips for Remote Workers",
      content: "Working from home can be challenging, but with the right strategies...",
      platform: "LinkedIn",
      scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      status: "scheduled"
    },
    {
      id: 2,
      title: "The Future of AI in Content Creation",
      content: "Artificial intelligence is revolutionizing how we create content...",
      platform: "Twitter",
      scheduledTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      status: "scheduled"
    },
    {
      id: 3,
      title: "Building a Personal Brand Online",
      content: "Your personal brand is your most valuable asset in the digital age...",
      platform: "Facebook",
      scheduledTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: "published"
    }
  ])
  
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    platform: 'LinkedIn',
    scheduledDate: '',
    scheduledTime: ''
  })
  
  const { toast } = useToast()

  const platforms = [
    { value: 'LinkedIn', label: 'LinkedIn', color: 'text-blue-600' },
    { value: 'Twitter', label: 'Twitter', color: 'text-sky-600' },
    { value: 'Facebook', label: 'Facebook', color: 'text-blue-700' },
    { value: 'Instagram', label: 'Instagram', color: 'text-pink-600' },
  ]

  const handleSchedulePost = () => {
    if (!formData.title || !formData.content || !formData.scheduledDate || !formData.scheduledTime) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const scheduledDateTime = new Date(`${formData.scheduledDate}T${formData.scheduledTime}`).toISOString()
    
    if (editingPost) {
      setScheduledPosts(posts => posts.map(post => 
        post.id === editingPost.id 
          ? { 
              ...post, 
              ...formData, 
              scheduledTime: scheduledDateTime 
            }
          : post
      ))
      toast({
        title: "Post updated!",
        description: "Your scheduled post has been updated.",
      })
    } else {
      const newPost = {
        id: Date.now(),
        ...formData,
        scheduledTime: scheduledDateTime,
        status: 'scheduled'
      }
      setScheduledPosts(posts => [...posts, newPost])
      toast({
        title: "Post scheduled!",
        description: `Your post has been scheduled for ${formatDateTime(scheduledDateTime)}.`,
      })
    }

    resetForm()
  }

  const handleEditPost = (post) => {
    setEditingPost(post)
    const scheduledDate = new Date(post.scheduledTime)
    setFormData({
      title: post.title,
      content: post.content,
      platform: post.platform,
      scheduledDate: scheduledDate.toISOString().split('T')[0],
      scheduledTime: scheduledDate.toTimeString().slice(0, 5)
    })
    setIsDialogOpen(true)
  }

  const handleDeletePost = (postId) => {
    setScheduledPosts(posts => posts.filter(post => post.id !== postId))
    toast({
      title: "Post deleted",
      description: "The scheduled post has been removed.",
    })
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      platform: 'LinkedIn',
      scheduledDate: '',
      scheduledTime: ''
    })
    setEditingPost(null)
    setIsDialogOpen(false)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="h-4 w-4 text-orange-500" />
      case 'published':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getPlatformColor = (platform) => {
    const platformObj = platforms.find(p => p.value === platform)
    return platformObj?.color || 'text-gray-600'
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <Calendar className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Content Scheduler</h1>
            <p className="text-muted-foreground">
              Schedule your content for optimal engagement
            </p>
          </div>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="mt-4 sm:mt-0" onClick={() => setEditingPost(null)}>
              <Plus className="mr-2 h-4 w-4" />
              Schedule Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingPost ? 'Edit Scheduled Post' : 'Schedule New Post'}
              </DialogTitle>
              <DialogDescription>
                Fill in the details below to schedule your content for publishing.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter post title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your post content here..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={6}
                />
              </div>

              <div className="space-y-2">
                <Label>Platform</Label>
                <div className="flex flex-wrap gap-2">
                  {platforms.map((platform) => (
                    <Button
                      key={platform.value}
                      variant={formData.platform === platform.value ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setFormData({ ...formData, platform: platform.value })}
                    >
                      {platform.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="scheduledDate">Date</Label>
                  <Input
                    id="scheduledDate"
                    type="date"
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="scheduledTime">Time</Label>
                  <Input
                    id="scheduledTime"
                    type="time"
                    value={formData.scheduledTime}
                    onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <Button onClick={handleSchedulePost} className="flex-1">
                  {editingPost ? 'Update Post' : 'Schedule Post'}
                </Button>
                <Button variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Scheduled Posts */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Scheduled Posts</h2>
        
        {scheduledPosts.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No scheduled posts</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Start scheduling your content to reach your audience at the perfect time.
              </p>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Schedule Your First Post
                </Button>
              </DialogTrigger>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {scheduledPosts
              .sort((a, b) => new Date(a.scheduledTime) - new Date(b.scheduledTime))
              .map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(post.status)}
                            <span className="capitalize">{post.status}</span>
                          </div>
                          <div className={`flex items-center space-x-1 ${getPlatformColor(post.platform)}`}>
                            <Share className="h-4 w-4" />
                            <span>{post.platform}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{formatDateTime(post.scheduledTime)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2 flex-shrink-0 ml-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditPost(post)}
                          disabled={post.status === 'published'}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeletePost(post.id)}
                          disabled={post.status === 'published'}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3">
                      {post.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SchedulerPage