import React, { useState } from 'react'
import { useAppContext } from '../contexts/AppContext'
import { v4 as uuidv4 } from 'uuid'

const LoginForm = () => {
  const { dispatch } = useAppContext()
  const [email, setEmail] = useState('')
  const [isSignup, setIsSignup] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return

    const user = {
      userId: uuidv4(),
      email,
      subscriptionTier: 'Free',
      createdAt: new Date().toISOString()
    }

    dispatch({ type: 'LOGIN', payload: user })
  }

  return (
    <div className="w-full max-w-md">
      <div className="card p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">AuraFlow Builder</h1>
          <p className="text-muted">Build & Launch AI-Powered Landing Pages with Confidence</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full input"
              placeholder="Enter your email"
              required
            />
          </div>

          <button type="submit" className="w-full btn-primary">
            {isSignup ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-sm text-primary hover:underline"
          >
            {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
        </div>

        <div className="mt-6 text-center">
          <div className="text-xs text-muted space-y-1">
            <p>✨ AI-powered content generation</p>
            <p>🛡️ Automated risk assessment</p>
            <p>📊 Built-in analytics dashboard</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginForm