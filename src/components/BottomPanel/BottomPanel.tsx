import { useState } from 'react'
import { ArrowUpDown, X, History } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import OrderHistoryModal from './OrderHistoryModal'
import './BottomPanel.css'

// Mock данные для позиций
const mockPositions = [
  {
    id: '13424527',
    openTime: '2024-12-13 15:33:26',
    symbol: 'SOL/USD',
    openPrice: 225.3000000,
    currentPrice: 225.3000000,
    lot: 0.10,
    type: 'buy',
    takeProfit: null,
    stopLoss: null,
    swap: 3.553,
    spread: 3.553,
    profit: -3.553,
  },
  {
    id: '13424528',
    openTime: '2024-12-13 15:33:26',
    symbol: 'SOL/USD',
    openPrice: 225.3000000,
    currentPrice: 225.3000000,
    lot: 0.10,
    type: 'buy',
    takeProfit: null,
    stopLoss: 225.3,
    swap: 3.553,
    spread: 3.553,
    profit: -3.553,
  },
  {
    id: '13424529',
    openTime: '2024-12-13 15:33:26',
    symbol: 'SOL/USD',
    openPrice: 225.3000000,
    currentPrice: 225.3000000,
    lot: 0.10,
    type: 'buy',
    takeProfit: 224,
    stopLoss: 224.8,
    swap: 3.553,
    spread: 3.553,
    profit: -3.553,
  },
  {
    id: '13424530',
    openTime: '2024-12-13 15:33:26',
    symbol: 'BTC/USD',
    openPrice: 86500.00,
    currentPrice: 87100.00,
    lot: 0.05,
    type: 'buy',
    takeProfit: 90000,
    stopLoss: 84000,
    swap: 2.15,
    spread: 2.15,
    profit: 185.1,
  },
  {
    id: '13424531',
    openTime: '2024-12-14 09:15:42',
    symbol: 'ETH/USD',
    openPrice: 2920.50,
    currentPrice: 2945.80,
    lot: 0.25,
    type: 'buy',
    takeProfit: 3100,
    stopLoss: 2800,
    swap: 1.85,
    spread: 1.85,
    profit: 63.25,
  },
  {
    id: '13424532',
    openTime: '2024-12-14 10:22:15',
    symbol: 'XRP/USD',
    openPrice: 2.38,
    currentPrice: 2.35,
    lot: 500,
    type: 'sell',
    takeProfit: 2.20,
    stopLoss: 2.50,
    swap: 0.45,
    spread: 0.45,
    profit: 15.00,
  },
  {
    id: '13424533',
    openTime: '2024-12-14 11:45:33',
    symbol: 'DOGE/USD',
    openPrice: 0.1250,
    currentPrice: 0.1235,
    lot: 1000,
    type: 'sell',
    takeProfit: 0.1100,
    stopLoss: 0.1350,
    swap: 0.12,
    spread: 0.12,
    profit: 1.50,
  },
  {
    id: '13424534',
    openTime: '2024-12-14 14:08:19',
    symbol: 'AVAX/USD',
    openPrice: 38.75,
    currentPrice: 39.20,
    lot: 0.50,
    type: 'buy',
    takeProfit: 45.00,
    stopLoss: 35.00,
    swap: 0.95,
    spread: 0.95,
    profit: 22.50,
  },
]

// Mock данные для баланса
const balanceInfo = {
  balance: 100,
  credit: 0,
  equity: 245.22,
  margin: 523.61,
  freeMargin: -278.39,
  profit: -754.78,
}

function BottomPanel() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState('active')
  const [positions] = useState(mockPositions)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  const tabs = [
    { id: 'active', label: t.positions.activeOrders },
    { id: 'limits', label: t.positions.orderLimits },
  ]

  const formatPrice = (price: number | null) => {
    if (price === null) return '-'
    return price.toFixed(price > 1000 ? 2 : 6)
  }

  return (
    <div className="bottom-panel">
      {/* Balance Header */}
      <div className="balance-header">
        <div className="balance-item">
          <span className="balance-label">{t.positions.balance}:</span>
          <span className="balance-value">{balanceInfo.balance} $</span>
        </div>
        <div className="balance-item">
          <span className="balance-label">{t.positions.credit}:</span>
          <span className="balance-value">{balanceInfo.credit} $</span>
        </div>
        <div className="balance-item">
          <span className="balance-label">{t.positions.equity}:</span>
          <span className="balance-value">{balanceInfo.equity} $</span>
        </div>
        <div className="balance-item">
          <span className="balance-label">{t.positions.margin}:</span>
          <span className="balance-value">{balanceInfo.margin} $</span>
        </div>
        <div className="balance-item">
          <span className="balance-label">{t.positions.freeMargin}:</span>
          <span className={`balance-value ${balanceInfo.freeMargin < 0 ? 'negative' : ''}`}>
            {balanceInfo.freeMargin} $
          </span>
        </div>
        <div className="balance-item">
          <span className="balance-label">{t.positions.profit}:</span>
          <span className={`balance-value ${balanceInfo.profit < 0 ? 'negative' : 'positive'}`}>
            {balanceInfo.profit} $
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bottom-panel-header">
        <div className="bottom-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`bottom-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="history-btn" onClick={() => setIsHistoryOpen(true)}>
          <History size={18} />
        </button>
      </div>
      
      {/* Content */}
      <div className="bottom-panel-content">
        {positions.length > 0 ? (
          <>
            {/* Desktop: Table */}
            <div className="positions-table-wrapper desktop-only">
              <table className="positions-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>{t.positions.time}</th>
                    <th>{t.positions.symbol}</th>
                    <th>{t.positions.openPrice}</th>
                    <th>{t.positions.currentPrice}</th>
                    <th>{t.positions.volume}</th>
                    <th>{t.positions.type}</th>
                    <th>Take Profit</th>
                    <th>Stop Loss</th>
                    <th>Swap</th>
                    <th>Spread</th>
                    <th>{t.positions.profit}</th>
                    <th>{t.positions.close}</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map(pos => (
                    <tr key={pos.id}>
                      <td className="cell-id">{pos.id}</td>
                      <td className="cell-time">{pos.openTime}</td>
                      <td className="cell-symbol">{pos.symbol}</td>
                      <td className="cell-price">{formatPrice(pos.openPrice)}</td>
                      <td className="cell-price">{formatPrice(pos.currentPrice)}</td>
                      <td className="cell-lot">{pos.lot.toFixed(2)}</td>
                      <td className={`cell-type ${pos.type}`}>{pos.type === 'buy' ? t.positions.buy : t.positions.sell}</td>
                      <td className="cell-tp">
                        {pos.takeProfit ? (
                          <span className="editable-cell">✏️ {pos.takeProfit}</span>
                        ) : '-'}
                      </td>
                      <td className="cell-sl">
                        {pos.stopLoss ? (
                          <span className="editable-cell">✏️ {pos.stopLoss}</span>
                        ) : '-'}
                      </td>
                      <td className="cell-swap">{pos.swap.toFixed(3)}</td>
                      <td className="cell-spread">{pos.spread.toFixed(3)}</td>
                      <td className={`cell-profit ${pos.profit >= 0 ? 'positive' : 'negative'}`}>
                        {pos.profit >= 0 ? pos.profit.toFixed(1) : pos.profit.toFixed(3)}
                      </td>
                      <td className="cell-close">
                        <button className="close-position-btn">
                          <X size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: Cards */}
            <div className="positions-cards mobile-only">
              {positions.map(pos => (
                <div key={pos.id} className="position-card">
                  {/* Card Header */}
                  <div className="position-card-header">
                    <div className="position-symbol-row">
                      <span className="position-symbol">{pos.symbol.replace('/', '')}</span>
                      <span className={`position-type-badge ${pos.type}`}>{pos.type === 'buy' ? t.positions.buy : t.positions.sell}</span>
                    </div>
                    <button className="close-order-btn">{t.positions.close}</button>
                  </div>

                  {/* Row 1: Opening time, Opening price, Current price */}
                  <div className="position-card-row three-cols">
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.time}</span>
                      <span className="cell-value">{pos.openTime}</span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.openPrice}</span>
                      <span className="cell-value">{formatPrice(pos.openPrice)}</span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.currentPrice}</span>
                      <span className="cell-value">{formatPrice(pos.currentPrice)}</span>
                    </div>
                  </div>

                  {/* Row 2: Lot, Investments, Profit, TP/SL, Edit */}
                  <div className="position-card-row five-cols">
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.volume}:</span>
                      <span className="cell-value">{pos.lot}</span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">{t.trade.investmentAmount}:</span>
                      <span className="cell-value">{(pos.lot * pos.openPrice * 0.001).toFixed(2)}</span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.profit}:</span>
                      <span className={`cell-value ${pos.profit >= 0 ? 'positive' : 'negative'}`}>
                        {pos.profit >= 0 ? pos.profit.toFixed(2) : pos.profit.toFixed(2)}
                      </span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">TP/SL:</span>
                      <span className="cell-value">
                        {pos.takeProfit || pos.stopLoss ? `${pos.takeProfit || '-'}/${pos.stopLoss || '-'}` : '-/-'}
                      </span>
                    </div>
                    <div className="position-card-cell">
                      <a href="#" className="edit-link">{t.positions.edit}</a>
                    </div>
                  </div>

                  {/* Row 3: Spread, Swap buy, Swap sell */}
                  <div className="position-card-row three-cols">
                    <div className="position-card-cell">
                      <span className="cell-label">Spread:</span>
                      <span className="cell-value">-</span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.swapBuy}:</span>
                      <span className="cell-value">-</span>
                    </div>
                    <div className="position-card-cell">
                      <span className="cell-label">{t.positions.swapSell}:</span>
                      <span className="cell-value">-</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <ArrowUpDown size={32} />
            </div>
            <p className="empty-text">{t.positions.noOrders}</p>
          </div>
        )}
      </div>

      {/* History Modal */}
      <OrderHistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
      />
    </div>
  )
}

export default BottomPanel
