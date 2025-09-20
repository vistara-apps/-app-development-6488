import React from 'react'
import { Shield, AlertTriangle, XCircle } from 'lucide-react'

const RiskScoreIndicator = ({ score, type = 'overall' }) => {
  const getScoreInfo = (score) => {
    if (score >= 80) {
      return {
        level: 'low',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        icon: Shield,
        label: 'Low Risk'
      }
    } else if (score >= 60) {
      return {
        level: 'medium',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-100',
        icon: AlertTriangle,
        label: 'Medium Risk'
      }
    } else {
      return {
        level: 'high',
        color: 'text-red-600',
        bgColor: 'bg-red-100',
        icon: XCircle,
        label: 'High Risk'
      }
    }
  }

  const scoreInfo = getScoreInfo(score)
  const Icon = scoreInfo.icon

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full ${scoreInfo.bgColor}`}>
      <Icon size={16} className={scoreInfo.color} />
      <span className={`text-sm font-medium ${scoreInfo.color}`}>
        {score}/100 - {scoreInfo.label}
      </span>
    </div>
  )
}

export default RiskScoreIndicator