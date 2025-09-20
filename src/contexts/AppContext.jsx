import React, { createContext, useContext, useReducer } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

const initialState = {
  user: null,
  pages: [],
  currentPage: null,
  riskAssessments: [],
  aiSuggestions: [],
  templates: [
    {
      id: 'template-1',
      name: 'Product Launch',
      description: 'Perfect for launching new products',
      thumbnail: 'https://via.placeholder.com/300x200',
      components: [
        { id: '1', type: 'hero', content: { title: 'Revolutionary Product', subtitle: 'Change your life today' } },
        { id: '2', type: 'features', content: { items: ['Feature 1', 'Feature 2', 'Feature 3'] } },
        { id: '3', type: 'cta', content: { text: 'Get Started', action: 'signup' } }
      ]
    },
    {
      id: 'template-2',
      name: 'Link in Bio',
      description: 'Social media link aggregator',
      thumbnail: 'https://via.placeholder.com/300x200',
      components: [
        { id: '1', type: 'profile', content: { name: 'Your Name', bio: 'Your bio here' } },
        { id: '2', type: 'links', content: { links: [{ title: 'Website', url: '#' }, { title: 'Store', url: '#' }] } }
      ]
    },
    {
      id: 'template-3',
      name: 'Newsletter Signup',
      description: 'Grow your email list',
      thumbnail: 'https://via.placeholder.com/300x200',
      components: [
        { id: '1', type: 'hero', content: { title: 'Stay Updated', subtitle: 'Get the latest news' } },
        { id: '2', type: 'newsletter', content: { placeholder: 'Enter your email' } }
      ]
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload }
    case 'LOGOUT':
      return { ...state, user: null, currentPage: null }
    case 'CREATE_PAGE':
      const newPage = {
        pageId: uuidv4(),
        userId: state.user.userId,
        name: action.payload.name || 'Untitled Page',
        contentJson: action.payload.components || [],
        designConfigJson: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        publishedUrl: null
      }
      return { 
        ...state, 
        pages: [...state.pages, newPage],
        currentPage: newPage
      }
    case 'UPDATE_PAGE':
      return {
        ...state,
        pages: state.pages.map(page => 
          page.pageId === action.payload.pageId 
            ? { ...page, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : page
        ),
        currentPage: state.currentPage?.pageId === action.payload.pageId 
          ? { ...state.currentPage, ...action.payload.updates, updatedAt: new Date().toISOString() }
          : state.currentPage
      }
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload }
    case 'ADD_RISK_ASSESSMENT':
      return { ...state, riskAssessments: [...state.riskAssessments, action.payload] }
    case 'ADD_AI_SUGGESTION':
      return { ...state, aiSuggestions: [...state.aiSuggestions, action.payload] }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const value = {
    ...state,
    dispatch
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}