import { useState } from 'react'
import { Lightbulb, Sparkles, Copy, Save, Plus } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { useToast } from '../components/ui/use-toast'
import openai from '../lib/openai'

const IdeationPage = () => {
  const [keywords, setKeywords] = useState('')
  const [topic, setTopic] = useState('')
  const [contentType, setContentType] = useState('blog')
  const [ideas, setIdeas] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()

  const generateIdeas = async () => {
    if (!keywords.trim() && !topic.trim()) {
      toast({
        title: "Input required",
        description: "Please provide keywords or a topic to generate ideas.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)

    try {
      const prompt = `Generate 5 creative content ideas for ${contentType} posts about "${topic || keywords}". 
      For each idea, provide:
      1. A compelling headline
      2. A brief description (2-3 sentences)
      3. Key points to cover
      
      Make the ideas engaging, actionable, and valuable for the audience. Format the response as a JSON array with objects containing: title, description, and keyPoints (array).`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a creative content strategist who generates engaging, actionable content ideas. Always respond with valid JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 1000,
      })

      let generatedIdeas
      try {
        generatedIdeas = JSON.parse(response.choices[0].message.content)
      } catch (parseError) {
        // Fallback to manual parsing if JSON is malformed
        const content = response.choices[0].message.content
        generatedIdeas = [
          {
            title: `Creative Content Ideas for ${topic || keywords}`,
            description: content,
            keyPoints: ['Engaging content', 'Actionable insights', 'Audience value']
          }
        ]
      }

      setIdeas(generatedIdeas.map((idea, index) => ({
        id: Date.now() + index,
        ...idea,
        timestamp: new Date().toISOString()
      })))

      toast({
        title: "Ideas generated!",
        description: `Created ${generatedIdeas.length} new content ideas for you.`,
      })
    } catch (error) {
      console.error('Error generating ideas:', error)
      toast({
        title: "Error",
        description: "Failed to generate ideas. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const copyIdea = (idea) => {
    const text = `${idea.title}\n\n${idea.description}\n\nKey Points:\n${idea.keyPoints.map(point => `• ${point}`).join('\n')}`
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: "Idea copied to clipboard.",
    })
  }

  const saveIdea = (idea) => {
    // In a real app, this would save to the database
    toast({
      title: "Saved!",
      description: "Idea saved to your drafts.",
    })
  }

  const contentTypes = [
    { value: 'blog', label: 'Blog Post' },
    { value: 'social', label: 'Social Media' },
    { value: 'email', label: 'Email Newsletter' },
    { value: 'video', label: 'Video Content' },
    { value: 'podcast', label: 'Podcast Episode' },
  ]

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-yellow-100 rounded-lg">
          <Lightbulb className="h-6 w-6 text-yellow-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">AI Content Ideation</h1>
          <p className="text-muted-foreground">
            Generate unlimited content ideas with AI-powered creativity
          </p>
        </div>
      </div>

      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <span>Generate Ideas</span>
          </CardTitle>
          <CardDescription>
            Provide keywords or a topic to generate creative content ideas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords</Label>
              <Input
                id="keywords"
                placeholder="e.g., artificial intelligence, productivity, fitness"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Comma-separated keywords for your content
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="topic">Topic or Theme</Label>
              <Input
                id="topic"
                placeholder="e.g., Remote work best practices"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Specific topic or theme to focus on
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Content Type</Label>
            <div className="flex flex-wrap gap-2">
              {contentTypes.map((type) => (
                <Button
                  key={type.value}
                  variant={contentType === type.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setContentType(type.value)}
                >
                  {type.label}
                </Button>
              ))}
            </div>
          </div>

          <Button 
            onClick={generateIdeas} 
            disabled={isGenerating}
            className="w-full md:w-auto"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Ideas
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Ideas */}
      {ideas.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Generated Ideas</h2>
            <Button variant="outline" onClick={() => setIdeas([])}>
              Clear All
            </Button>
          </div>
          
          <div className="grid gap-6">
            {ideas.map((idea) => (
              <Card key={idea.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl leading-tight">{idea.title}</CardTitle>
                    <div className="flex space-x-2 flex-shrink-0 ml-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyIdea(idea)}
                        title="Copy to clipboard"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => saveIdea(idea)}
                        title="Save idea"
                      >
                        <Save className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{idea.description}</p>
                  
                  {idea.keyPoints && idea.keyPoints.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Key Points to Cover:</h4>
                      <ul className="space-y-1">
                        {idea.keyPoints.map((point, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-start">
                            <span className="text-accent mr-2">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-xs text-muted-foreground">
                      Generated {new Date(idea.timestamp).toLocaleString()}
                    </span>
                    <Button size="sm" variant="outline">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Draft
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {ideas.length === 0 && !isGenerating && (
        <Card className="text-center py-12">
          <CardContent>
            <Lightbulb className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No ideas generated yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Enter keywords or a topic above and click "Generate Ideas" to get started with AI-powered content ideation.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default IdeationPage