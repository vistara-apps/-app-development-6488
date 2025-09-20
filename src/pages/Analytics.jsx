import React from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { TrendingUp, Users, MousePointer, Eye } from 'lucide-react'

const Analytics = () => {
  // Mock data for demo
  const pageViews = [
    { name: 'Mon', views: 1200, conversions: 45 },
    { name: 'Tue', views: 1100, conversions: 52 },
    { name: 'Wed', views: 1400, conversions: 38 },
    { name: 'Thu', views: 1300, conversions: 65 },
    { name: 'Fri', views: 1600, conversions: 72 },
    { name: 'Sat', views: 900, conversions: 28 },
    { name: 'Sun', views: 800, conversions: 31 }
  ]

  const deviceData = [
    { name: 'Desktop', value: 45, color: '#0088FE' },
    { name: 'Mobile', value: 35, color: '#00C49F' },
    { name: 'Tablet', value: 20, color: '#FFBB28' }
  ]

  const stats = [
    { label: 'Total Views', value: '8,400', change: '+12%', icon: Eye, color: 'text-blue-600' },
    { label: 'Unique Visitors', value: '6,200', change: '+8%', icon: Users, color: 'text-green-600' },
    { label: 'Conversions', value: '331', change: '+24%', icon: MousePointer, color: 'text-purple-600' },
    { label: 'Conversion Rate', value: '3.94%', change: '+16%', icon: TrendingUp, color: 'text-orange-600' }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-muted">Track your page performance and user behavior</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card p-6">
              <div className="flex items-center justify-between mb-2">
                <Icon className={stat.color} size={24} />
                <span className="text-sm font-medium text-green-600">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted">{stat.label}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Page Views Chart */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Page Views & Conversions</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pageViews}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="views" fill="#3B82F6" />
              <Bar dataKey="conversions" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Device Distribution */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="card p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Conversion Funnel</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">8,400</p>
            <p className="text-sm text-muted">Page Views</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">2,100</p>
            <p className="text-sm text-muted">Engaged Users</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <p className="text-2xl font-bold text-orange-600">850</p>
            <p className="text-sm text-muted">Form Started</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">331</p>
            <p className="text-sm text-muted">Conversions</p>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">AI-Powered Insights</h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Optimization Opportunity</h4>
            <p className="text-sm text-blue-700">
              Your mobile conversion rate is 23% lower than desktop. Consider simplifying your mobile form to reduce friction.
            </p>
          </div>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="font-medium text-green-800 mb-2">Performance Highlight</h4>
            <p className="text-sm text-green-700">
              Your Friday traffic shows 35% higher conversion rates. Consider increasing ad spend on Fridays.
            </p>
          </div>
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <h4 className="font-medium text-orange-800 mb-2">Risk Alert</h4>
            <p className="text-sm text-orange-700">
              High bounce rate detected on mobile devices. Review your page loading speed and mobile UX.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics