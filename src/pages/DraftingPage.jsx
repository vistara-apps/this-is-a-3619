import { useState } from 'react'
import { PenTool, Sparkles, Save, Eye, Copy } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { useToast } from '../components/ui/use-toast'
import openai from '../lib/openai'

const DraftingPage = () => {
  const [title, setTitle] = useState('')
  const [prompt, setPrompt] = useState('')
  const [contentType, setContentType] = useState('blog')
  const [tone, setTone] = useState('professional')
  const [length, setLength] = useState('medium')
  const [generatedDraft, setGeneratedDraft] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isPreview, setIsPreview] = useState(false)
  const { toast } = useToast()

  const generateDraft = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt required",
        description: "Please provide a prompt to generate a draft.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)

    try {
      const lengthMap = {
        short: '200-400 words',
        medium: '500-800 words',
        long: '1000-1500 words'
      }

      const systemPrompt = `You are an expert content writer. Create high-quality ${contentType} content with a ${tone} tone. 
      The content should be approximately ${lengthMap[length]}. 
      Make it engaging, well-structured, and valuable for readers.`

      const userPrompt = `Write a ${contentType} ${title ? `titled "${title}"` : ''} about: ${prompt}
      
      Please include:
      - A compelling introduction
      - Well-organized main content with clear sections
      - Practical insights or actionable advice
      - A strong conclusion
      
      Make it ${tone} in tone and suitable for the target audience.`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: userPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      })

      const draft = response.choices[0].message.content
      setGeneratedDraft(draft)

      toast({
        title: "Draft generated!",
        description: "Your content draft is ready for editing.",
      })
    } catch (error) {
      console.error('Error generating draft:', error)
      toast({
        title: "Error",
        description: "Failed to generate draft. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const saveDraft = () => {
    // In a real app, this would save to the database
    toast({
      title: "Draft saved!",
      description: "Your draft has been saved successfully.",
    })
  }

  const copyDraft = () => {
    navigator.clipboard.writeText(generatedDraft)
    toast({
      title: "Copied!",
      description: "Draft copied to clipboard.",
    })
  }

  const contentTypes = [
    { value: 'blog', label: 'Blog Post' },
    { value: 'social', label: 'Social Media Post' },
    { value: 'email', label: 'Email Newsletter' },
    { value: 'article', label: 'Article' },
    { value: 'script', label: 'Video Script' },
  ]

  const tones = [
    { value: 'professional', label: 'Professional' },
    { value: 'conversational', label: 'Conversational' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'authoritative', label: 'Authoritative' },
    { value: 'humorous', label: 'Humorous' },
  ]

  const lengths = [
    { value: 'short', label: 'Short (200-400 words)' },
    { value: 'medium', label: 'Medium (500-800 words)' },
    { value: 'long', label: 'Long (1000-1500 words)' },
  ]

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <PenTool className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">AI Content Drafting</h1>
          <p className="text-muted-foreground">
            Generate initial drafts and refine them to perfection
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span>Generate Draft</span>
            </CardTitle>
            <CardDescription>
              Provide details about the content you want to create
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title (Optional)</Label>
              <Input
                id="title"
                placeholder="e.g., 10 Tips for Better Productivity"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="prompt">Content Prompt</Label>
              <Textarea
                id="prompt"
                placeholder="Describe what you want to write about. Be as specific as possible..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
              />
            </div>

            <div className="space-y-4">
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

              <div className="space-y-2">
                <Label>Tone</Label>
                <div className="flex flex-wrap gap-2">
                  {tones.map((toneOption) => (
                    <Button
                      key={toneOption.value}
                      variant={tone === toneOption.value ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setTone(toneOption.value)}
                    >
                      {toneOption.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Length</Label>
                <div className="flex flex-col gap-2">
                  {lengths.map((lengthOption) => (
                    <Button
                      key={lengthOption.value}
                      variant={length === lengthOption.value ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLength(lengthOption.value)}
                      className="justify-start"
                    >
                      {lengthOption.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <Button 
              onClick={generateDraft} 
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Draft
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Generated Draft */}
        <div className="space-y-6">
          {generatedDraft && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Generated Draft</CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsPreview(!isPreview)}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      {isPreview ? 'Edit' : 'Preview'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copyDraft}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={saveDraft}
                    >
                      <Save className="mr-2 h-4 w-4" />
                      Save
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isPreview ? (
                  <div className="prose prose-sm max-w-none">
                    {generatedDraft.split('\n').map((paragraph, index) => (
                      <p key={index} className="mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <Textarea
                    value={generatedDraft}
                    onChange={(e) => setGeneratedDraft(e.target.value)}
                    rows={20}
                    className="font-mono text-sm"
                  />
                )}
              </CardContent>
            </Card>
          )}

          {/* Empty State */}
          {!generatedDraft && !isGenerating && (
            <Card className="text-center py-12">
              <CardContent>
                <PenTool className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No draft generated yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Fill out the form on the left and click "Generate Draft" to create your content with AI.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default DraftingPage