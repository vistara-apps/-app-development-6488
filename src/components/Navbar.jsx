import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Edit, 
  FileTemplate, 
  BarChart3, 
  User,
  LogOut
} from 'lucide-react'
import { useAppContext } from '../contexts/AppContext'

const Navbar = () => {
  const { user, dispatch } = useAppContext()
  const location = useLocation()

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/builder', icon: Edit, label: 'Builder' },
    { path: '/templates', icon: FileTemplate, label: 'Templates' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' }
  ]

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-primary">
              AuraFlow Builder
            </Link>
            
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map(({ path, icon: Icon, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    location.pathname === path
                      ? 'bg-primary text-white'
                      : 'text-muted hover:text-text hover:bg-gray-100'
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <User size={16} className="text-muted" />
              <span className="hidden sm:inline">{user?.email}</span>
              <span className="px-2 py-1 text-xs bg-accent text-white rounded-sm">
                {user?.subscriptionTier || 'Free'}
              </span>
            </div>
            
            <button
              onClick={handleLogout}
              className="p-2 text-muted hover:text-text rounded-md hover:bg-gray-100 transition-colors duration-200"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar