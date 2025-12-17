export interface Asset {
  id: string
  symbol: string
  name: string
  icon: string
  price: number
  change: number
  leverage?: number
  isNew?: boolean
  isHot?: boolean
  category: string[]
}

export const assets: Asset[] = [
  {
    id: 'btc',
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: '₿',
    price: 86278.14,
    change: -3.78,
    leverage: 200,
    category: ['all', 'main'],
  },
  {
    id: 'eth',
    symbol: 'ETH',
    name: 'Ethereum',
    icon: 'Ξ',
    price: 2923.09,
    change: -5.82,
    leverage: 100,
    category: ['all', 'main'],
  },
  {
    id: 'gold',
    symbol: 'GOLD',
    name: 'Gold',
    icon: '🥇',
    price: 4289.77,
    change: -1.20,
    leverage: 200,
    category: ['all', 'main'],
  },
  {
    id: 'pump',
    symbol: 'PUMP',
    name: 'Pump',
    icon: '🚀',
    price: 0.002406,
    change: -8.01,
    isHot: true,
    category: ['all', 'meme'],
  },
  {
    id: 'algo',
    symbol: 'ALGO',
    name: 'Algorand',
    icon: '◈',
    price: 0.1143,
    change: -4.61,
    isNew: true,
    category: ['all', 'main', 'ai'],
  },
  {
    id: 'aster',
    symbol: 'ASTER',
    name: 'Aster',
    icon: '✦',
    price: 0.8165,
    change: -9.64,
    isNew: true,
    category: ['all', 'gaming'],
  },
  {
    id: 'dash',
    symbol: 'DASH',
    name: 'Dash',
    icon: '◇',
    price: 40.34,
    change: -4.93,
    isNew: true,
    category: ['all', 'main'],
  },
  {
    id: 'ip',
    symbol: 'IP',
    name: 'Story Protocol',
    icon: '○',
    price: 1.702,
    change: -6.87,
    isNew: true,
    category: ['all', 'ai'],
  },
  {
    id: 'sol',
    symbol: 'SOL',
    name: 'Solana',
    icon: '◎',
    price: 142.50,
    change: 2.35,
    leverage: 50,
    category: ['all', 'main'],
  },
  {
    id: 'doge',
    symbol: 'DOGE',
    name: 'Dogecoin',
    icon: '🐕',
    price: 0.0821,
    change: -3.21,
    leverage: 50,
    category: ['all', 'meme'],
  },
]

export const categories = [
  { id: 'all', label: 'Все' },
  { id: 'main', label: 'Основные' },
  { id: 'defi', label: 'DeFi' },
  { id: 'meme', label: 'Мемы' },
  { id: 'gaming', label: 'Gaming & Metaverse' },
  { id: 'ai', label: 'AI и Технологии' },
]

