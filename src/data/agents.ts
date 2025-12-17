import { Agent } from '../types/agent'

export const availableAgents: Agent[] = [
  {
    id: 'trend-driven',
    name: 'Trend Driven',
    avatar: '🤖',
    description: 'Торговый агент стремится ловить тренды в BTCUSD, используя индикаторы EMA, SMA и ADX.',
    community: 'Walbi community',
    stats: {
      volume: '515 тыс.',
      traders: '2,2 тыс.',
      pnl: '-',
    },
    strategy: 'Торговый агент стремится ловить тренды в BTCUSD, используя индикаторы EMA, SMA и ADX, с фокусом на управление риском и избегание боковиков. Он использует подтверждение сигналов (EMA относительно SMA + высокий ADX), учитывает сжатие/расширение полос Боллинджера и ориентируется на волатильность (ATR) для установки стопов и тейков.',
  },
  {
    id: 'macro-reflex',
    name: 'Macro Reflex',
    avatar: '🧠',
    description: 'Анализирует макроэкономические данные для принятия торговых решений.',
    community: 'Walbi community',
    stats: {
      volume: '205 тыс.',
      traders: '860',
      pnl: '+0,28%',
    },
    strategy: 'Macro Reflex анализирует макроэкономические индикаторы и новости для определения направления рынка.',
  },
  {
    id: 'anti-crowd',
    name: 'Anti Crowd',
    avatar: '🎭',
    description: 'Контрарианская стратегия, торгует против толпы.',
    community: 'Walbi community',
    stats: {
      volume: '150 тыс.',
      traders: '520',
      pnl: '+1,5%',
    },
    strategy: 'Anti Crowd использует анализ настроений рынка и открытого интереса для поиска точек разворота.',
  },
]

