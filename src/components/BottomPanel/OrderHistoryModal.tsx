import { X } from 'lucide-react'
import './OrderHistoryModal.css'

interface HistoryOrder {
  id: string
  symbol: string
  type: 'buy' | 'sell'
  openTime: string
  closeTime: string
  lot: number
  investments: number
  openPrice: number
  closePrice: number
  profit: number
  takeProfit: number | null
  stopLoss: number | null
  spread: number
  swapBuy: number
  swapSell: number
}

// Mock данные для истории
const mockHistory: HistoryOrder[] = [
  {
    id: '1',
    symbol: 'ETH/USD',
    type: 'buy',
    openTime: '2025-12-09 13:21:36',
    closeTime: '2025-12-09 13:22:38',
    lot: 0.01,
    investments: 0.16,
    openPrice: 3118.63,
    closePrice: 3117.94,
    profit: -0.0069,
    takeProfit: null,
    stopLoss: null,
    spread: 0,
    swapBuy: 0,
    swapSell: 0,
  },
  {
    id: '2',
    symbol: 'ETH/USD',
    type: 'buy',
    openTime: '2025-11-13 01:14:18',
    closeTime: '2025-11-13 20:55:46',
    lot: 10000,
    investments: 171322.50,
    openPrice: 3426.45,
    closePrice: 3327.23,
    profit: -992200,
    takeProfit: null,
    stopLoss: null,
    spread: 0,
    swapBuy: 0,
    swapSell: 0,
  },
]

interface OrderHistoryModalProps {
  isOpen: boolean
  onClose: () => void
}

function OrderHistoryModal({ isOpen, onClose }: OrderHistoryModalProps) {
  if (!isOpen) return null

  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU', { maximumFractionDigits: 2 })
  }

  const formatProfit = (profit: number) => {
    return profit.toLocaleString('ru-RU', { maximumFractionDigits: 4 })
  }

  return (
    <div className="history-modal-overlay" onClick={onClose}>
      <div className="history-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="history-modal-header">
          <div className="history-tabs">
            <button className="history-tab active">Order history</button>
            <button className="history-tab">Order limits history</button>
          </div>
          <button className="history-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="history-modal-content">
          {mockHistory.map(order => (
            <div key={order.id} className="history-card">
              {/* Card Header */}
              <div className="history-card-header">
                <span className="history-symbol">{order.symbol.replace('/', '')}</span>
                <span className={`history-type-badge ${order.type}`}>{order.type}</span>
              </div>

              {/* Row 1: Times, Lot, Investments */}
              <div className="history-card-row four-cols">
                <div className="history-card-cell">
                  <span className="cell-label">Opening time</span>
                  <span className="cell-value">{order.openTime}</span>
                </div>
                <div className="history-card-cell">
                  <span className="cell-label">Closing time</span>
                  <span className="cell-value">{order.closeTime}</span>
                </div>
                <div className="history-card-cell">
                  <span className="cell-label">Lot</span>
                  <span className="cell-value">{order.lot.toLocaleString()}</span>
                </div>
                <div className="history-card-cell">
                  <span className="cell-label">Investments</span>
                  <span className="cell-value">{formatPrice(order.investments)}</span>
                </div>
              </div>

              {/* Row 2: Prices, Profit */}
              <div className="history-card-row three-cols">
                <div className="history-card-cell">
                  <span className="cell-label">Opening price</span>
                  <span className="cell-value">{formatPrice(order.openPrice)}</span>
                </div>
                <div className="history-card-cell">
                  <span className="cell-label">Closing price</span>
                  <span className="cell-value">{formatPrice(order.closePrice)}</span>
                </div>
                <div className="history-card-cell align-right">
                  <span className="cell-label">Profit</span>
                  <span className={`cell-value ${order.profit >= 0 ? 'positive' : 'negative'}`}>
                    {formatProfit(order.profit)}
                  </span>
                </div>
              </div>

              {/* Row 3: TP/SL */}
              <div className="history-card-row two-cols">
                <div className="history-card-cell">
                  <span className="cell-label">Take profit:</span>
                  <span className="cell-value">{order.takeProfit ?? '-'}</span>
                </div>
                <div className="history-card-cell align-right">
                  <span className="cell-label">Stop loss:</span>
                  <span className="cell-value">{order.stopLoss ?? '-'}</span>
                </div>
              </div>

              {/* Row 4: Spread, Swaps */}
              <div className="history-card-row three-cols">
                <div className="history-card-cell">
                  <span className="cell-label">Spread:</span>
                  <span className="cell-value accent">{order.spread}</span>
                </div>
                <div className="history-card-cell">
                  <span className="cell-label">Swap buy:</span>
                  <span className="cell-value accent">{order.swapBuy}</span>
                </div>
                <div className="history-card-cell">
                  <span className="cell-label">Swap sell:</span>
                  <span className="cell-value accent">{order.swapSell}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OrderHistoryModal

