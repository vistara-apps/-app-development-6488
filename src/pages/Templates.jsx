import React from 'react'
import { useAppContext } from '../contexts/AppContext'
import TemplateCard from '../components/TemplateCard'

const Templates = () => {
  const { templates } = useAppContext()

  const categories = [
    { name: 'All', filter: () => true },
    { name: 'Product Launch', filter: (t) => t.name.includes('Product') },
    { name: 'Social Media', filter: (t) => t.name.includes('Link') },
    { name: 'Email Collection', filter: (t) => t.name.includes('Newsletter') }
  ]

  const [selectedCategory, setSelectedCategory] = React.useState('All')
  
  const filteredTemplates = templates.filter(
    categories.find(c => c.name === selectedCategory)?.filter || (() => true)
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Templates</h1>
        <p className="text-muted">Choose from our collection of conversion-optimized templates</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setSelectedCategory(category.name)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              selectedCategory === category.name
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text hover:border-primary'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted">No templates found in this category</p>
        </div>
      )}
    </div>
  )
}

export default Templates