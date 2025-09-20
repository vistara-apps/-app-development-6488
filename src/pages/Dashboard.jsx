import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Edit, BarChart3, Shield } from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'
import RiskScoreIndicator from '../components/RiskScoreIndicator'

const Dashboard = () => {
  const { pages, dispatch } = useAppContext()

  const createNewPage = () => {
    dispatch({
      type: 'CREATE_PAGE',
      payload: { name: 'New Page' }
    })
  }

  const stats = [
    { label: 'Total Pages', value: pages.length, icon: Edit },
    { label: 'Published', value: pages.filter(p => p.publishedUrl).length, icon: BarChart3 },
    { label: 'Avg Risk Score', value: '85', icon: Shield }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted">Manage your landing pages and track performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <Icon className="text-primary" size={24} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link to="/builder" onClick={createNewPage} className="card p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="text-center">
            <Plus className="mx-auto mb-3 text-primary" size={32} />
            <h3 className="font-semibold mb-2">New Page</h3>
            <p className="text-sm text-muted">Start from scratch</p>
          </div>
        </Link>

        <Link to="/templates" className="card p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="text-center">
            <Edit className="mx-auto mb-3 text-primary" size={32} />
            <h3 className="font-semibold mb-2">Use Template</h3>
            <p className="text-sm text-muted">Quick start options</p>
          </div>
        </Link>

        <Link to="/analytics" className="card p-6 hover:shadow-lg transition-shadow duration-200">
          <div className="text-center">
            <BarChart3 className="mx-auto mb-3 text-primary" size={32} />
            <h3 className="font-semibold mb-2">Analytics</h3>
            <p className="text-sm text-muted">Track performance</p>
          </div>
        </Link>

        <div className="card p-6">
          <div className="text-center">
            <Shield className="mx-auto mb-3 text-primary" size={32} />
            <h3 className="font-semibold mb-2">Risk Assessment</h3>
            <p className="text-sm text-muted">Check compliance</p>
          </div>
        </div>
      </div>

      {/* Recent Pages */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Recent Pages</h2>
          <Link to="/builder" onClick={createNewPage} className="btn-primary">
            Create New Page
          </Link>
        </div>

        {pages.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-muted mb-4">No pages created yet</p>
            <Link to="/templates" className="btn-primary">
              Browse Templates
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <div key={page.pageId} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold">{page.name}</h3>
                  <RiskScoreIndicator score={Math.floor(Math.random() * 40) + 60} />
                </div>
                
                <p className="text-sm text-muted mb-4">
                  {page.contentJson.length} components • Updated {new Date(page.updatedAt).toLocaleDateString()}
                </p>
                
                <div className="flex space-x-2">
                  <Link
                    to={`/builder/${page.pageId}`}
                    onClick={() => dispatch({ type: 'SET_CURRENT_PAGE', payload: page })}
                    className="btn-primary text-sm flex-1 text-center"
                  >
                    Edit
                  </Link>
                  <Link to="/analytics" className="btn-secondary text-sm">
                    Analytics
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard