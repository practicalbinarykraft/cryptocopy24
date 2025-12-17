import { useState } from 'react'
import { ChevronDown, ChevronUp, Copy, Check } from 'lucide-react'
import { Signal } from '../../data/signals'
import { useTrade } from '../../context/TradeContext'
import { useLanguage } from '../../context/LanguageContext'
import './SignalCard.css'

interface SignalCardProps {
  signal: Signal
}

function SignalCard({ signal }: SignalCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const { copySignal } = useTrade()
  const { t } = useLanguage()

  const handleCopySignal = () => {
    copySignal(signal)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU', { maximumFractionDigits: 1 })
  }

  // Расчёт позиции цены между SL и TP (в процентах)
  const calculateProgress = () => {
    if (signal.direction === 'buy') {
      // Для покупки: SL внизу, TP вверху
      const range = signal.takeProfit - signal.stopLoss
      const position = signal.price - signal.stopLoss
      return Math.max(0, Math.min(100, (position / range) * 100))
    } else {
      // Для продажи: SL вверху, TP внизу
      const range = signal.stopLoss - signal.takeProfit
      const position = signal.stopLoss - signal.price
      return Math.max(0, Math.min(100, (position / range) * 100))
    }
  }

  // Расчёт дельты от точки входа
  const priceDelta = signal.price - signal.entry
  const priceDeltaPercent = ((priceDelta / signal.entry) * 100).toFixed(2)
  const isDeltaPositive = signal.direction === 'buy' ? priceDelta >= 0 : priceDelta <= 0

  // Расчёт потенциальной прибыли от текущей цены
  const potentialProfit = signal.direction === 'buy'
    ? ((signal.takeProfit - signal.price) / signal.price * 100).toFixed(2)
    : ((signal.price - signal.takeProfit) / signal.price * 100).toFixed(2)

  const progress = calculateProgress()

  return (
    <div className="signal-card">
      {/* Header */}
      <div className="signal-header">
        <div className="signal-agent">
          <div className="signal-avatar">{signal.agentAvatar}</div>
          <div className="signal-agent-info">
            <span className="signal-agent-name">{signal.agentName}</span>
            <span className="signal-pair">{signal.pair}</span>
          </div>
        </div>
        <div className="signal-header-right">
          <span className={`signal-direction ${signal.direction}`}>
            {signal.direction === 'buy' ? `${t.signals.buy} ↑` : `${t.signals.sell} ↓`}
          </span>
          <button 
            className={`copy-signal-btn ${isCopied ? 'copied' : ''}`}
            onClick={handleCopySignal}
          >
            {isCopied ? <Check size={12} /> : <Copy size={12} />}
            {isCopied ? t.signals.copied : t.signals.copy}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="signal-progress-container">
        <div className="progress-labels">
          <span className="progress-label sl">SL</span>
          <span className="progress-label tp">TP</span>
        </div>
        <div className="signal-progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
          <div 
            className="progress-marker"
            style={{ left: `${progress}%` }}
          >
            <span className="marker-price">{formatPrice(signal.price)}</span>
          </div>
        </div>
        <div className="progress-values">
          <span className="progress-value sl">{formatPrice(signal.stopLoss)}</span>
          <span className="progress-value tp">{formatPrice(signal.takeProfit)}</span>
        </div>
      </div>

      {/* Price Comparison */}
      <div className="signal-comparison">
        <div className="comparison-table">
          <span className="comparison-header">{t.signals.entryPrice}</span>
          <span className="comparison-arrow-cell"></span>
          <span className="comparison-header right">{t.signals.currentPrice}</span>
          
          <span className="price-entry">{formatPrice(signal.entry)}</span>
          <span className="price-arrow">→</span>
          <span className="price-current">{formatPrice(signal.price)}</span>
        </div>
        <div className={`price-delta ${isDeltaPositive ? 'positive' : 'negative'}`}>
          <span className="delta-label">{t.signals.currentProfit}:</span> {priceDelta >= 0 ? '+' : ''}{priceDeltaPercent}%
        </div>
        <div className="comparison-potential">
          <span className="potential-label">💰 {t.signals.potential}</span>
          <span className="potential-value">+{potentialProfit}%</span>
        </div>
      </div>

      {/* Short Info (TP/SL) */}
      <div className="signal-targets">
        <div className="target-item">
          <span className="target-label">TP:</span>
          <span className="target-value tp">{formatPrice(signal.takeProfit)}</span>
        </div>
        <div className="target-item">
          <span className="target-label">SL:</span>
          <span className="target-value sl">{formatPrice(signal.stopLoss)}</span>
        </div>
      </div>

      {/* Expanded Info */}
      {isExpanded && (
        <div className="signal-expanded">
          {/* Stats */}
          <div className="signal-stats">
            <div className="signal-stat">
              <span className="stat-label">{t.signals.total}</span>
              <span className="stat-value">{signal.stats.total}</span>
            </div>
            <div className="signal-stat">
              <span className="stat-label">{t.signals.wins}</span>
              <span className="stat-value wins">{signal.stats.wins}</span>
            </div>
            <div className="signal-stat">
              <span className="stat-label">{t.signals.losses}</span>
              <span className="stat-value losses">{signal.stats.losses}</span>
            </div>
          </div>

          {/* Risk Info */}
          <div className="signal-risk-info">
            <div className="risk-row">
              <span className="risk-label">{t.signals.risk}:</span>
              <span className="risk-value negative">{signal.risk}%</span>
            </div>
            <div className="risk-row">
              <span className="risk-label">{t.signals.profit}:</span>
              <span className="risk-value positive">{signal.profit}%</span>
            </div>
            <div className="risk-row">
              <span className="risk-label">{t.signals.riskReward}:</span>
              <span className="risk-value">{signal.riskReward}</span>
            </div>
          </div>

          {/* Unlock Button */}
          {signal.isLocked && (
            <button className="unlock-signal-btn">
              {t.signals.detailedAnalytics}
            </button>
          )}
        </div>
      )}

      {/* Toggle Button */}
      <button 
        className="toggle-details-btn"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? (
          <>{t.signals.showLess} <ChevronUp size={14} /></>
        ) : (
          <>{t.signals.showMore} <ChevronDown size={14} /></>
        )}
      </button>
    </div>
  )
}

export default SignalCard
