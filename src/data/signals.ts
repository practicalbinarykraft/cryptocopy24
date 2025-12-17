export type RiskLevel = 'low' | 'medium' | 'high'
export type TimeFrame = 'short' | 'medium' | 'long'

export interface Signal {
  id: string
  agentName: string
  agentAvatar: string
  pair: string
  direction: 'buy' | 'sell'
  price: number
  stats: {
    total: number
    wins: number
    losses: number
  }
  entry: number
  takeProfit: number
  stopLoss: number
  risk: number
  profit: number
  riskReward: number
  isLocked: boolean
  riskLevel: RiskLevel
  timeFrame: TimeFrame
}

export const signals: Signal[] = [
  {
    id: '1',
    agentName: 'MoonGazer',
    agentAvatar: '🌙',
    pair: 'BTCUSDT',
    direction: 'buy',
    price: 86508,
    stats: {
      total: 52,
      wins: 24,
      losses: 28,
    },
    entry: 85113.2,
    takeProfit: 90104.7,
    stopLoss: 81523.3,
    risk: 4.22,
    profit: 5.86,
    riskReward: 0.72,
    isLocked: true,
    riskLevel: 'medium',
    timeFrame: 'medium',
  },
  {
    id: '2',
    agentName: 'TrendHunter',
    agentAvatar: '🎯',
    pair: 'ETHUSDT',
    direction: 'buy',
    price: 2945.50,
    stats: {
      total: 38,
      wins: 27,
      losses: 11,
    },
    entry: 2920.0,
    takeProfit: 3150.0,
    stopLoss: 2850.0,
    risk: 2.40,
    profit: 7.88,
    riskReward: 3.28,
    isLocked: false,
    riskLevel: 'low',
    timeFrame: 'long',
  },
  {
    id: '3',
    agentName: 'ScalpMaster',
    agentAvatar: '⚡',
    pair: 'SOLUSDT',
    direction: 'sell',
    price: 142.30,
    stats: {
      total: 124,
      wins: 89,
      losses: 35,
    },
    entry: 143.50,
    takeProfit: 138.20,
    stopLoss: 146.80,
    risk: 2.30,
    profit: 3.69,
    riskReward: 1.60,
    isLocked: true,
    riskLevel: 'low',
    timeFrame: 'short',
  },
  {
    id: '4',
    agentName: 'WhaleWatcher',
    agentAvatar: '🐋',
    pair: 'XRPUSDT',
    direction: 'buy',
    price: 2.35,
    stats: {
      total: 67,
      wins: 45,
      losses: 22,
    },
    entry: 2.28,
    takeProfit: 2.65,
    stopLoss: 2.15,
    risk: 5.70,
    profit: 16.23,
    riskReward: 2.85,
    isLocked: false,
    riskLevel: 'medium',
    timeFrame: 'medium',
  },
  {
    id: '5',
    agentName: 'DipBuyer',
    agentAvatar: '📉',
    pair: 'DOGEUSDT',
    direction: 'buy',
    price: 0.1245,
    stats: {
      total: 89,
      wins: 52,
      losses: 37,
    },
    entry: 0.1180,
    takeProfit: 0.1450,
    stopLoss: 0.1050,
    risk: 11.02,
    profit: 22.88,
    riskReward: 2.08,
    isLocked: true,
    riskLevel: 'high',
    timeFrame: 'short',
  },
  {
    id: '6',
    agentName: 'AITrader',
    agentAvatar: '🤖',
    pair: 'AVAXUSDT',
    direction: 'sell',
    price: 38.50,
    stats: {
      total: 156,
      wins: 98,
      losses: 58,
    },
    entry: 39.20,
    takeProfit: 35.80,
    stopLoss: 41.50,
    risk: 5.87,
    profit: 8.67,
    riskReward: 1.48,
    isLocked: false,
    riskLevel: 'medium',
    timeFrame: 'long',
  },
  {
    id: '7',
    agentName: 'NightOwl',
    agentAvatar: '🦉',
    pair: 'LINKUSDT',
    direction: 'buy',
    price: 14.85,
    stats: {
      total: 43,
      wins: 31,
      losses: 12,
    },
    entry: 14.20,
    takeProfit: 17.50,
    stopLoss: 13.00,
    risk: 8.45,
    profit: 23.24,
    riskReward: 2.75,
    isLocked: false,
    riskLevel: 'high',
    timeFrame: 'medium',
  },
]

// Уникальные агенты для фильтра
export const uniqueAgents = [...new Set(signals.map(s => s.agentName))]

// Уникальные пары для фильтра
export const uniquePairs = [...new Set(signals.map(s => s.pair))]
