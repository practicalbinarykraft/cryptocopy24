import { createContext, useContext, useState, ReactNode } from 'react'
import { Signal } from '../data/signals'

interface CopiedSignal {
  price: string
  tpPrice: string
  slPrice: string
  direction: 'buy' | 'sell'
  pair: string
}

interface TradeContextType {
  copiedSignal: CopiedSignal | null
  copySignal: (signal: Signal) => void
  clearCopiedSignal: () => void
}

const TradeContext = createContext<TradeContextType | undefined>(undefined)

export function TradeProvider({ children }: { children: ReactNode }) {
  const [copiedSignal, setCopiedSignal] = useState<CopiedSignal | null>(null)

  const copySignal = (signal: Signal) => {
    setCopiedSignal({
      price: signal.entry.toString(),
      tpPrice: signal.takeProfit.toString(),
      slPrice: signal.stopLoss.toString(),
      direction: signal.direction,
      pair: signal.pair,
    })

    // Автоматически очищаем через 10 секунд (мигание закончится)
    setTimeout(() => {
      setCopiedSignal(null)
    }, 10000)
  }

  const clearCopiedSignal = () => {
    setCopiedSignal(null)
  }

  return (
    <TradeContext.Provider value={{ copiedSignal, copySignal, clearCopiedSignal }}>
      {children}
    </TradeContext.Provider>
  )
}

export function useTrade() {
  const context = useContext(TradeContext)
  if (context === undefined) {
    throw new Error('useTrade must be used within a TradeProvider')
  }
  return context
}

