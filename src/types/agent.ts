export interface Agent {
  id: string
  name: string
  avatar: string
  description: string
  community: string
  stats: {
    volume: string
    traders: string
    pnl: string
  }
  strategy?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'agent'
  content: string
  timestamp: Date
}

