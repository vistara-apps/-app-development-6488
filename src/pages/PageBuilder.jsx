import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Save, Eye, Settings } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'
import PageBuilderCanvas from '../components/PageBuilderCanvas'
import ComponentLibrary from '../components/ComponentLibrary'
import AIConfigPanel from '../components/AIConfigPanel'
import RiskScoreIndicator from '../components/RiskScoreIndicator'

const PageBuilder = () => {
  const { pageId } = useParams()
  const { currentPage, pages, dispatch } = useAppContext()

  useEffect(() => {
    if (pageId && !currentPage) {
      const page = pages.find(p => p.pageId === pageId)
      if (page) {
        dispatch({ type: 'SET_CURRENT_PAGE', payload: page })
      }
    }
  }, [pageId, currentPage, pages, dispatch])

  const handleSave = () => {
    if (!currentPage) return
    
    // Simulate save
    console.log('Saving page:', currentPage)
    
    // Run risk assessment
    const riskAssessment = {
      assessmentId: Date.now().toString(),
      pageId: currentPage.pageId,
      privacyScore: Math.floor(Math.random() * 30) + 70,
      legalScore: Math.floor(Math.random() * 25) + 75,
      fraudScore: Math.floor(Math.random() * 35) + 65,
      readinessScore: Math.floor(Math.random() * 20) + 80,
      mitigationStepsJson: [
        "Add privacy policy link",
        "Include GDPR compliance notice",
        "Verify contact information"
      ],
      createdAt: new Date().toISOString()
    }
    
    dispatch({ type: 'ADD_RISK_ASSESSMENT', payload: riskAssessment })
  }

  const handlePreview = () => {
    // Open preview in new tab
    console.log('Opening preview for:', currentPage)
  }

  if (!currentPage) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-muted">No page selected. Please select a page from the dashboard.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-surface border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold">{currentPage.name}</h1>
            <RiskScoreIndicator score={Math.floor(Math.random() * 40) + 60} />
          </div>
          
          <div className="flex items-center space-x-3">
            <button onClick={handlePreview} className="btn-secondary flex items-center space-x-2">
              <Eye size={16} />
              <span>Preview</span>
            </button>
            <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
              <Save size={16} />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-80 bg-surface border-r border-border overflow-y-auto">
          <div className="p-4 space-y-6">
            <ComponentLibrary />
            <AIConfigPanel />
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-auto bg-white">
          <div className="p-6">
            <PageBuilderCanvas />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-surface border-l border-border overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center space-x-2 mb-4">
              <Settings size={20} className="text-primary" />
              <h3 className="text-lg font-semibold">Page Settings</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Page Name</label>
                <input
                  type="text"
                  value={currentPage.name}
                  onChange={(e) => dispatch({
                    type: 'UPDATE_PAGE',
                    payload: {
                      pageId: currentPage.pageId,
                      updates: { name: e.target.value }
                    }
                  })}
                  className="w-full input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Meta Description</label>
                <textarea
                  placeholder="Enter meta description..."
                  className="w-full input min-h-20"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Custom CSS</label>
                <textarea
                  placeholder="/* Custom styles */"
                  className="w-full input min-h-32 font-mono text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PageBuilder