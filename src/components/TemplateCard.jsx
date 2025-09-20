import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext'

const TemplateCard = ({ template }) => {
  const { dispatch } = useAppContext()
  const navigate = useNavigate()

  const handleUseTemplate = () => {
    dispatch({
      type: 'CREATE_PAGE',
      payload: {
        name: `${template.name} Page`,
        components: template.components
      }
    })
    navigate('/builder')
  }

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-video bg-gray-100 relative overflow-hidden">
        <img 
          src={template.thumbnail} 
          alt={template.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{template.name}</h3>
        <p className="text-muted text-sm mb-4">{template.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">
            {template.components.length} components
          </span>
          <button
            onClick={handleUseTemplate}
            className="btn-primary text-sm"
          >
            Use Template
          </button>
        </div>
      </div>
    </div>
  )
}

export default TemplateCard