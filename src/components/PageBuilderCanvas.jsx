import React from 'react'
import { useDrop } from 'react-dnd'
import { useAppContext } from '../contexts/AppContext'
import ComponentRenderer from './ComponentRenderer'

const PageBuilderCanvas = () => {
  const { currentPage, dispatch } = useAppContext()

  const [{ isOver }, drop] = useDrop({
    accept: 'component',
    drop: (item) => {
      const newComponent = {
        id: Date.now().toString(),
        type: item.type,
        content: getDefaultContent(item.type)
      }
      
      const updatedComponents = [...(currentPage?.contentJson || []), newComponent]
      
      dispatch({
        type: 'UPDATE_PAGE',
        payload: {
          pageId: currentPage.pageId,
          updates: { contentJson: updatedComponents }
        }
      })
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  })

  const getDefaultContent = (type) => {
    switch (type) {
      case 'hero':
        return { title: 'Hero Title', subtitle: 'Hero subtitle text' }
      case 'text':
        return { text: 'Add your text content here' }
      case 'image':
        return { src: 'https://via.placeholder.com/400x200', alt: 'Placeholder image' }
      case 'button':
        return { text: 'Click Me', action: 'link', url: '#' }
      case 'form':
        return { fields: [{ type: 'email', placeholder: 'Enter your email' }] }
      default:
        return {}
    }
  }

  const components = currentPage?.contentJson || []

  return (
    <div
      ref={drop}
      className={`min-h-96 p-4 border-2 border-dashed transition-colors duration-200 ${
        isOver ? 'border-primary bg-blue-50' : 'border-border'
      }`}
    >
      {components.length === 0 ? (
        <div className="text-center text-muted py-12">
          <p>Drag components here to start building your page</p>
        </div>
      ) : (
        <div className="space-y-4">
          {components.map((component) => (
            <ComponentRenderer key={component.id} component={component} />
          ))}
        </div>
      )}
    </div>
  )
}

export default PageBuilderCanvas