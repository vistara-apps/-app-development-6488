import React, { useState } from 'react'
import { Bot, Wand2, FileText, Palette } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'
import OpenAI from 'openai'

const AIConfigPanel = () => {
  const { currentPage, dispatch } = useAppContext()
  const [loading, setLoading] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [suggestions, setSuggestions] = useState([])

  // Note: In production, use environment variables and proper API key management
  const openai = new OpenAI({
    apiKey: 'demo-key-placeholder',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generateContent = async (type) => {
    if (!currentPage || !prompt) return
    
    setLoading(true)
    try {
      // Mock AI response for demo purposes
      const mockSuggestions = {
        headline: [
          "Transform Your Business Today",
          "Unlock Your Potential Now",
          "The Future Starts Here"
        ],
        copy: [
          "Discover how our innovative solution can revolutionize your workflow and boost productivity by 300%.",
          "Join thousands of satisfied customers who have already transformed their business with our platform.",
          "Experience the power of cutting-edge technology designed to simplify your life."
        ],
        cta: [
          "Get Started Free",
          "Claim Your Spot",
          "Start Your Journey"
        ]
      }

      const newSuggestions = mockSuggestions[type] || []
      setSuggestions(newSuggestions)

      // Add to context
      dispatch({
        type: 'ADD_AI_SUGGESTION',
        payload: {
          suggestionId: Date.now().toString(),
          pageId: currentPage.pageId,
          type,
          content: newSuggestions,
          createdAt: new Date().toISOString()
        }
      })

    } catch (error) {
      console.error('AI generation error:', error)
    }
    setLoading(false)
  }

  const applyDesignSuggestion = () => {
    // Mock design improvements
    const designSuggestions = [
      "Increase contrast for better readability",
      "Add more whitespace around CTAs",
      "Use larger font sizes for mobile",
      "Improve color accessibility"
    ]
    
    setSuggestions(designSuggestions)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Bot className="text-primary" size={20} />
        <h3 className="text-lg font-semibold">AI Assistant</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Describe your page goals
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Create a landing page for a productivity app targeting small business owners..."
            className="w-full input min-h-20"
          />
        </div>

        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={() => generateContent('headline')}
            disabled={loading || !prompt}
            className="flex items-center justify-center space-x-2 p-3 border border-border rounded-lg hover:border-primary transition-colors duration-200 disabled:opacity-50"
          >
            <Wand2 size={16} />
            <span>Generate Headlines</span>
          </button>

          <button
            onClick={() => generateContent('copy')}
            disabled={loading || !prompt}
            className="flex items-center justify-center space-x-2 p-3 border border-border rounded-lg hover:border-primary transition-colors duration-200 disabled:opacity-50"
          >
            <FileText size={16} />
            <span>Generate Copy</span>
          </button>

          <button
            onClick={() => generateContent('cta')}
            disabled={loading || !prompt}
            className="flex items-center justify-center space-x-2 p-3 border border-border rounded-lg hover:border-primary transition-colors duration-200 disabled:opacity-50"
          >
            <MousePointer size={16} />
            <span>Generate CTAs</span>
          </button>

          <button
            onClick={applyDesignSuggestion}
            className="flex items-center justify-center space-x-2 p-3 border border-border rounded-lg hover:border-primary transition-colors duration-200"
          >
            <Palette size={16} />
            <span>Design Suggestions</span>
          </button>
        </div>

        {loading && (
          <div className="text-center text-muted">
            <p>Generating suggestions...</p>
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium">AI Suggestions</h4>
            <div className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AIConfigPanel