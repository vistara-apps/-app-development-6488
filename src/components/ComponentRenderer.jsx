import React, { useState } from 'react'
import { Edit2, Trash2 } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'

const ComponentRenderer = ({ component }) => {
  const { currentPage, dispatch } = useAppContext()
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState(component.content)

  const handleSave = () => {
    const updatedComponents = currentPage.contentJson.map(comp =>
      comp.id === component.id ? { ...comp, content } : comp
    )
    
    dispatch({
      type: 'UPDATE_PAGE',
      payload: {
        pageId: currentPage.pageId,
        updates: { contentJson: updatedComponents }
      }
    })
    setIsEditing(false)
  }

  const handleDelete = () => {
    const updatedComponents = currentPage.contentJson.filter(comp => comp.id !== component.id)
    
    dispatch({
      type: 'UPDATE_PAGE',
      payload: {
        pageId: currentPage.pageId,
        updates: { contentJson: updatedComponents }
      }
    })
  }

  const renderComponent = () => {
    switch (component.type) {
      case 'hero':
        return (
          <div className="text-center py-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg">
            {isEditing ? (
              <div className="space-y-4">
                <input
                  value={content.title}
                  onChange={(e) => setContent({ ...content, title: e.target.value })}
                  className="w-full p-2 text-black rounded"
                  placeholder="Title"
                />
                <input
                  value={content.subtitle}
                  onChange={(e) => setContent({ ...content, subtitle: e.target.value })}
                  className="w-full p-2 text-black rounded"
                  placeholder="Subtitle"
                />
              </div>
            ) : (
              <>
                <h1 className="text-5xl font-extrabold leading-none mb-4">{content.title}</h1>
                <p className="text-xl">{content.subtitle}</p>
              </>
            )}
          </div>
        )
      
      case 'text':
        return (
          <div className="prose max-w-none">
            {isEditing ? (
              <textarea
                value={content.text}
                onChange={(e) => setContent({ ...content, text: e.target.value })}
                className="w-full p-2 border rounded min-h-32"
                placeholder="Enter your text"
              />
            ) : (
              <p>{content.text}</p>
            )}
          </div>
        )
      
      case 'image':
        return (
          <div className="text-center">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  value={content.src}
                  onChange={(e) => setContent({ ...content, src: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="Image URL"
                />
                <input
                  value={content.alt}
                  onChange={(e) => setContent({ ...content, alt: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="Alt text"
                />
              </div>
            ) : (
              <img src={content.src} alt={content.alt} className="max-w-full h-auto rounded-lg" />
            )}
          </div>
        )
      
      case 'button':
        return (
          <div className="text-center">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  value={content.text}
                  onChange={(e) => setContent({ ...content, text: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="Button text"
                />
                <input
                  value={content.url}
                  onChange={(e) => setContent({ ...content, url: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="URL"
                />
              </div>
            ) : (
              <button className="btn-primary">{content.text}</button>
            )}
          </div>
        )
      
      case 'form':
        return (
          <div className="max-w-md mx-auto">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  value={content.fields[0]?.placeholder || ''}
                  onChange={(e) => setContent({ 
                    ...content, 
                    fields: [{ ...content.fields[0], placeholder: e.target.value }] 
                  })}
                  className="w-full p-2 border rounded"
                  placeholder="Field placeholder"
                />
              </div>
            ) : (
              <div className="space-y-4">
                {content.fields.map((field, index) => (
                  <input
                    key={index}
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full input"
                  />
                ))}
                <button className="w-full btn-primary">Submit</button>
              </div>
            )}
          </div>
        )
      
      default:
        return <div className="p-4 bg-gray-100 rounded">Unknown component type</div>
    }
  }

  return (
    <div className="relative group">
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
        <div className="flex space-x-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                ✓
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                ✕
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                <Edit2 size={12} />
              </button>
              <button
                onClick={handleDelete}
                className="p-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                <Trash2 size={12} />
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="border border-transparent group-hover:border-primary rounded-lg transition-colors duration-200">
        {renderComponent()}
      </div>
    </div>
  )
}

export default ComponentRenderer