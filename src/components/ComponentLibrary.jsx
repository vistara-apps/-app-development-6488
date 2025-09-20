import React from 'react'
import { useDrag } from 'react-dnd'
import { Type, Image, MousePointer, FileText, Layout } from 'lucide-react'

const components = [
  { type: 'hero', icon: Layout, label: 'Hero Section' },
  { type: 'text', icon: Type, label: 'Text Block' },
  { type: 'image', icon: Image, label: 'Image' },
  { type: 'button', icon: MousePointer, label: 'Button' },
  { type: 'form', icon: FileText, label: 'Form' }
]

const DraggableComponent = ({ component }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type: component.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  })

  const Icon = component.icon

  return (
    <div
      ref={drag}
      className={`p-3 border border-border rounded-lg cursor-move hover:border-primary transition-colors duration-200 ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex flex-col items-center space-y-2">
        <Icon size={24} className="text-muted" />
        <span className="text-sm font-medium text-center">{component.label}</span>
      </div>
    </div>
  )
}

const ComponentLibrary = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Components</h3>
      <div className="grid grid-cols-1 gap-3">
        {components.map((component) => (
          <DraggableComponent key={component.type} component={component} />
        ))}
      </div>
    </div>
  )
}

export default ComponentLibrary