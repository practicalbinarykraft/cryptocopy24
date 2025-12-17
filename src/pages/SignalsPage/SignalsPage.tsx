import { useState, useRef, useMemo } from 'react'
import { Clock, TrendingUp, TrendingDown, X, ArrowUpRight, Check, ChevronDown, Filter, Bot, Zap, Clock3, AlertTriangle, Bell } from 'lucide-react'
import { signals, Signal, uniqueAgents, uniquePairs, RiskLevel, TimeFrame } from '../../data/signals'
import { useLanguage } from '../../context/LanguageContext'
import './SignalsPage.css'

// Типы для фильтров
type DirectionFilter = 'all' | 'buy' | 'sell'

interface Filters {
  agent: string | null
  direction: DirectionFilter
  pair: string | null
  riskLevel: RiskLevel | null
  timeFrame: TimeFrame | null
}

function SignalsPage() {
  const { t } = useLanguage()
  
  // Фильтры
  const [filters, setFilters] = useState<Filters>({
    agent: null,
    direction: 'all',
    pair: null,
    riskLevel: null,
    timeFrame: null,
  })
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  // Фильтрация сигналов
  const filteredSignals = useMemo(() => {
    return signals.filter(signal => {
      if (filters.agent && signal.agentName !== filters.agent) return false
      if (filters.direction !== 'all' && signal.direction !== filters.direction) return false
      if (filters.pair && signal.pair !== filters.pair) return false
      if (filters.riskLevel && signal.riskLevel !== filters.riskLevel) return false
      if (filters.timeFrame && signal.timeFrame !== filters.timeFrame) return false
      return true
    })
  }, [filters])

  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null)
  const [swipeOffset, setSwipeOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  
  const cardRef = useRef<HTMLDivElement>(null)
  const startX = useRef(0)
  const currentX = useRef(0)
  
  const currentSignal = filteredSignals[currentIndex]
  
  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  // Сброс индекса при изменении фильтров
  const updateFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentIndex(0)
    setActiveDropdown(null)
  }

  const resetFilters = () => {
    setFilters({
      agent: null,
      direction: 'all',
      pair: null,
      riskLevel: null,
      timeFrame: null,
    })
    setCurrentIndex(0)
  }

  const hasActiveFilters = filters.agent || filters.direction !== 'all' || filters.pair || filters.riskLevel || filters.timeFrame

  // Swipe handlers
  const handleDragStart = (clientX: number) => {
    setIsDragging(true)
    startX.current = clientX
    currentX.current = clientX
  }

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return
    
    currentX.current = clientX
    const diff = currentX.current - startX.current
    setSwipeOffset(diff)
    
    if (diff > 50) {
      setSwipeDirection('right')
    } else if (diff < -50) {
      setSwipeDirection('left')
    } else {
      setSwipeDirection(null)
    }
  }

  const handleDragEnd = () => {
    if (!isDragging) return
    setIsDragging(false)
    
    const diff = currentX.current - startX.current
    const threshold = 100
    
    if (diff > threshold) {
      animateSwipe('right')
    } else if (diff < -threshold) {
      animateSwipe('left')
    } else {
      setSwipeOffset(0)
      setSwipeDirection(null)
    }
  }

  const animateSwipe = (direction: 'left' | 'right') => {
    const targetOffset = direction === 'right' ? 500 : -500
    setSwipeOffset(targetOffset)
    
    setTimeout(() => {
      if (direction === 'right') {
        setShowConfirmModal(true)
      } else {
        goToNext()
      }
      setSwipeOffset(0)
      setSwipeDirection(null)
    }, 300)
  }

  const goToNext = () => {
    if (currentIndex < filteredSignals.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handleSkip = () => {
    animateSwipe('left')
  }

  const handleTrade = () => {
    animateSwipe('right')
  }

  const handleConfirmTrade = (amount: number) => {
    console.log('Trade confirmed:', currentSignal, 'Amount:', amount)
    setShowConfirmModal(false)
    goToNext()
  }

  const handleCancelTrade = () => {
    setShowConfirmModal(false)
  }

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.clientX)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX)
  }

  const handleMouseUp = () => {
    handleDragEnd()
  }

  const handleMouseLeave = () => {
    if (isDragging) {
      handleDragEnd()
    }
  }

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientX)
  }

  const handleTouchEnd = () => {
    handleDragEnd()
  }

  // Card style based on swipe
  const cardStyle = {
    transform: `translateX(${swipeOffset}px) rotate(${swipeOffset * 0.03}deg)`,
    transition: isDragging ? 'none' : 'transform 0.3s ease-out',
  }

  // Расчёт процентов TP и SL
  const tpPercent = currentSignal ? ((currentSignal.takeProfit - currentSignal.entry) / currentSignal.entry * 100).toFixed(0) : '0'
  const slPercent = currentSignal ? ((currentSignal.stopLoss - currentSignal.entry) / currentSignal.entry * 100).toFixed(0) : '0'

  return (
    <div className="signals-page">
      {/* Filters Section */}
      <div className="signals-filters">
        <div className="filters-row">
          <div className="filters-title">
            <Filter size={18} />
            {t.filters.title}
          </div>

          {/* Agent Filter */}
          <div className="filter-dropdown">
            <button 
              className={`filter-btn ${filters.agent ? 'active' : ''}`}
              onClick={() => setActiveDropdown(activeDropdown === 'agent' ? null : 'agent')}
            >
              <Bot size={16} />
              {filters.agent || t.filters.agent}
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'agent' && (
              <div className="filter-menu">
                <button 
                  className={`filter-option ${!filters.agent ? 'selected' : ''}`}
                  onClick={() => updateFilter('agent', null)}
                >
                  {t.filters.allAgents}
                </button>
                {uniqueAgents.map(agent => (
                  <button
                    key={agent}
                    className={`filter-option ${filters.agent === agent ? 'selected' : ''}`}
                    onClick={() => updateFilter('agent', agent)}
                  >
                    {signals.find(s => s.agentName === agent)?.agentAvatar} {agent}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Direction Filter */}
          <div className="filter-dropdown">
            <button 
              className={`filter-btn ${filters.direction !== 'all' ? 'active' : ''}`}
              onClick={() => setActiveDropdown(activeDropdown === 'direction' ? null : 'direction')}
            >
              {filters.direction === 'buy' ? <TrendingUp size={16} /> : 
               filters.direction === 'sell' ? <TrendingDown size={16} /> : 
               <TrendingUp size={16} />}
              {filters.direction === 'all' ? t.filters.direction : 
               filters.direction === 'buy' ? t.filters.long : t.filters.short}
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'direction' && (
              <div className="filter-menu">
                <button 
                  className={`filter-option ${filters.direction === 'all' ? 'selected' : ''}`}
                  onClick={() => updateFilter('direction', 'all')}
                >
                  {t.filters.allDirections}
                </button>
                <button 
                  className={`filter-option ${filters.direction === 'buy' ? 'selected' : ''}`}
                  onClick={() => updateFilter('direction', 'buy')}
                >
                  <TrendingUp size={14} /> {t.filters.long}
                </button>
                <button 
                  className={`filter-option ${filters.direction === 'sell' ? 'selected' : ''}`}
                  onClick={() => updateFilter('direction', 'sell')}
                >
                  <TrendingDown size={14} /> {t.filters.short}
                </button>
              </div>
            )}
          </div>

          {/* Pair Filter */}
          <div className="filter-dropdown">
            <button 
              className={`filter-btn ${filters.pair ? 'active' : ''}`}
              onClick={() => setActiveDropdown(activeDropdown === 'pair' ? null : 'pair')}
            >
              <span className="filter-coin-icon">₿</span>
              {filters.pair ? filters.pair.replace('USDT', '') : t.filters.pair}
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'pair' && (
              <div className="filter-menu">
                <button 
                  className={`filter-option ${!filters.pair ? 'selected' : ''}`}
                  onClick={() => updateFilter('pair', null)}
                >
                  {t.filters.allPairs}
                </button>
                {uniquePairs.map(pair => (
                  <button
                    key={pair}
                    className={`filter-option ${filters.pair === pair ? 'selected' : ''}`}
                    onClick={() => updateFilter('pair', pair)}
                  >
                    {pair}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Risk Level Filter */}
          <div className="filter-dropdown">
            <button 
              className={`filter-btn ${filters.riskLevel ? 'active' : ''}`}
              onClick={() => setActiveDropdown(activeDropdown === 'risk' ? null : 'risk')}
            >
              <AlertTriangle size={16} />
              {filters.riskLevel === 'low' ? t.filters.lowRisk : 
               filters.riskLevel === 'medium' ? t.filters.mediumRisk : 
               filters.riskLevel === 'high' ? t.filters.highRisk : t.filters.risk}
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'risk' && (
              <div className="filter-menu">
                <button 
                  className={`filter-option ${!filters.riskLevel ? 'selected' : ''}`}
                  onClick={() => updateFilter('riskLevel', null)}
                >
                  {t.filters.anyRisk}
                </button>
                <button 
                  className={`filter-option risk-low ${filters.riskLevel === 'low' ? 'selected' : ''}`}
                  onClick={() => updateFilter('riskLevel', 'low')}
                >
                  🟢 {t.filters.lowRisk}
                </button>
                <button 
                  className={`filter-option risk-medium ${filters.riskLevel === 'medium' ? 'selected' : ''}`}
                  onClick={() => updateFilter('riskLevel', 'medium')}
                >
                  🟡 {t.filters.mediumRisk}
                </button>
                <button 
                  className={`filter-option risk-high ${filters.riskLevel === 'high' ? 'selected' : ''}`}
                  onClick={() => updateFilter('riskLevel', 'high')}
                >
                  🔴 {t.filters.highRisk}
                </button>
              </div>
            )}
          </div>

          {/* Time Frame Filter */}
          <div className="filter-dropdown">
            <button 
              className={`filter-btn ${filters.timeFrame ? 'active' : ''}`}
              onClick={() => setActiveDropdown(activeDropdown === 'timeframe' ? null : 'timeframe')}
            >
              <Clock3 size={16} />
              {filters.timeFrame === 'short' ? t.filters.shortTerm : 
               filters.timeFrame === 'medium' ? t.filters.mediumTerm : 
               filters.timeFrame === 'long' ? t.filters.longTerm : t.filters.timeframe}
              <ChevronDown size={14} />
            </button>
            {activeDropdown === 'timeframe' && (
              <div className="filter-menu">
                <button 
                  className={`filter-option ${!filters.timeFrame ? 'selected' : ''}`}
                  onClick={() => updateFilter('timeFrame', null)}
                >
                  {t.filters.anyTimeframe}
                </button>
                <button 
                  className={`filter-option ${filters.timeFrame === 'short' ? 'selected' : ''}`}
                  onClick={() => updateFilter('timeFrame', 'short')}
                >
                  <Zap size={14} /> {t.filters.shortTerm}
                </button>
                <button 
                  className={`filter-option ${filters.timeFrame === 'medium' ? 'selected' : ''}`}
                  onClick={() => updateFilter('timeFrame', 'medium')}
                >
                  <Clock3 size={14} /> {t.filters.mediumTerm}
                </button>
                <button 
                  className={`filter-option ${filters.timeFrame === 'long' ? 'selected' : ''}`}
                  onClick={() => updateFilter('timeFrame', 'long')}
                >
                  <TrendingUp size={14} /> {t.filters.longTerm}
                </button>
              </div>
            )}
          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <button className="filter-reset-btn" onClick={resetFilters}>
              <X size={14} />
              {t.filters.reset}
            </button>
          )}

          {/* Right section */}
          <div className="filters-right">
            <div className="filter-results">
              {t.filters.signalsCount}: <strong>{filteredSignals.length}</strong>
            </div>
            <button className="notify-btn">
              <Bell size={16} />
              {t.filters.notify}
            </button>
          </div>
        </div>

        {/* Active Filters Tags - вторая строка */}
        {hasActiveFilters && (
          <div className="active-filters-row">
            <span className="active-filters-label">{t.signalsPage.active}:</span>
            {filters.agent && (
              <span className="filter-tag">
                {signals.find(s => s.agentName === filters.agent)?.agentAvatar} {filters.agent}
                <X size={12} onClick={() => updateFilter('agent', null)} />
              </span>
            )}
            {filters.direction !== 'all' && (
              <span className="filter-tag">
                {filters.direction === 'buy' ? `↑ ${t.filters.long}` : `↓ ${t.filters.short}`}
                <X size={12} onClick={() => updateFilter('direction', 'all')} />
              </span>
            )}
            {filters.pair && (
              <span className="filter-tag">
                {filters.pair}
                <X size={12} onClick={() => updateFilter('pair', null)} />
              </span>
            )}
            {filters.riskLevel && (
              <span className="filter-tag">
                {filters.riskLevel === 'low' ? `🟢 ${t.filters.lowRisk}` : 
                 filters.riskLevel === 'medium' ? `🟡 ${t.filters.mediumRisk}` : `🔴 ${t.filters.highRisk}`}
                <X size={12} onClick={() => updateFilter('riskLevel', null)} />
              </span>
            )}
            {filters.timeFrame && (
              <span className="filter-tag">
                {filters.timeFrame === 'short' ? `⚡ ${t.filters.shortTerm}` : 
                 filters.timeFrame === 'medium' ? `⏱ ${t.filters.mediumTerm}` : `📈 ${t.filters.longTerm}`}
                <X size={12} onClick={() => updateFilter('timeFrame', null)} />
              </span>
            )}
          </div>
        )}
      </div>

      <div className="signals-page-content">
        {filteredSignals.length === 0 ? (
          <div className="no-signals">
            <Filter size={48} />
            <h3>{t.signalsPage.noSignals}</h3>
            <p>{t.signalsPage.tryChangeFilters}</p>
            <button className="reset-btn" onClick={resetFilters}>{t.signalsPage.resetFilters}</button>
          </div>
        ) : currentSignal ? (
          <>
            {/* Swipe hints */}
            <div className="swipe-hints">
              <div className={`swipe-hint left ${swipeDirection === 'left' ? 'active' : ''}`}>
                <X size={32} />
                <span>{t.signalsPage.skip}</span>
              </div>
              <div className={`swipe-hint right ${swipeDirection === 'right' ? 'active' : ''}`}>
                <Check size={32} />
                <span>{t.signalsPage.confirmTrade}</span>
              </div>
            </div>

            {/* Signal Card */}
            <div 
              ref={cardRef}
              className={`signal-detail-card ${swipeDirection ? `swiping-${swipeDirection}` : ''}`}
              style={cardStyle}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Agent Header */}
              <div className="signal-agent-header">
                <div className="agent-avatar-large">{currentSignal.agentAvatar}</div>
                <div className="agent-info">
                  <span className="agent-label">AI-агент</span>
                  <span className="agent-name-large">{currentSignal.agentName} →</span>
                </div>
              </div>

              {/* Tags */}
              <div className="signal-tags">
                <span className="signal-tag time">
                  <Clock size={14} />
                  2h ago
                </span>
                <span className="signal-tag asset">
                  <span className="tag-dot"></span>
                  {currentSignal.pair.replace('USDT', '')}
                </span>
                <span className={`signal-tag direction ${currentSignal.direction}`}>
                  {currentSignal.direction === 'buy' ? (
                    <>
                      <TrendingUp size={14} />
                      {t.filters.long}
                    </>
                  ) : (
                    <>
                      <TrendingDown size={14} />
                      {t.filters.short}
                    </>
                  )}
                </span>
                <span className={`signal-tag risk ${currentSignal.riskLevel}`}>
                  {currentSignal.riskLevel === 'low' ? '🟢' : currentSignal.riskLevel === 'medium' ? '🟡' : '🔴'}
                  {currentSignal.riskLevel === 'low' ? 'Low' : currentSignal.riskLevel === 'medium' ? 'Med' : 'High'}
                </span>
                <span className="signal-tag timeframe">
                  {currentSignal.timeFrame === 'short' ? '⚡' : currentSignal.timeFrame === 'medium' ? '⏱' : '📈'}
                  {currentSignal.timeFrame === 'short' ? 'Short' : currentSignal.timeFrame === 'medium' ? 'Mid' : 'Long'}
                </span>
              </div>

              {/* Description */}
              <div className="signal-description">
                <p>
                  {currentSignal.direction === 'buy' 
                    ? `Бычий сигнал на ${currentSignal.pair}. Рынок показывает признаки разворота. Ожидается рост до уровня ${formatPrice(currentSignal.takeProfit)}.`
                    : `Медвежий сигнал на ${currentSignal.pair}. Ожидается снижение цены. Цель — ${formatPrice(currentSignal.takeProfit)}.`
                  }
                </p>
              </div>

              {/* Mini Chart */}
              <div className="signal-chart-container">
                <div className="chart-placeholder">
                  <div className="chart-candles">
                    <div className="candle red"></div>
                    <div className="candle green"></div>
                    <div className="candle green tall"></div>
                    <div className="candle red"></div>
                    <div className="candle green"></div>
                    <div className="candle green"></div>
                    <div className="candle red small"></div>
                    <div className="candle green"></div>
                  </div>
                  
                  <div className="chart-line tp-line">
                    <span className="line-label">TP</span>
                    <span className="line-value">{formatPrice(currentSignal.takeProfit)}</span>
                  </div>
                  
                  <div className="chart-price-marker">
                    <span className="price-badge">{formatPrice(currentSignal.price)}</span>
                  </div>
                  
                  <div className="chart-line sl-line">
                    <span className="line-label">SL</span>
                    <span className="line-value">{formatPrice(currentSignal.stopLoss)}</span>
                  </div>
                </div>
              </div>

              {/* Trade Info */}
              <div className="signal-trade-info">
                <div className="trade-amount">
                  <span className="amount-icon">💰</span>
                  <span className="amount-value">1,00</span>
                </div>
                <div className="trade-targets">
                  <span className="target tp">
                    TP <strong>+{tpPercent}%</strong>
                  </span>
                  <span className="target sl">
                    <strong>{slPercent}%</strong> SL
                  </span>
                </div>
              </div>

              {/* Swipe instruction */}
              <div className="swipe-instruction">
                {t.signalsPage.swipeHint}
              </div>

              {/* Action Buttons */}
              <div className="signal-actions">
                <button className="action-btn skip" onClick={handleSkip}>
                  {t.signalsPage.skip}
                  <X size={18} />
                </button>
                <button 
                  className={`action-btn trade ${currentSignal.direction}`}
                  onClick={handleTrade}
                >
                  {currentSignal.direction === 'buy' ? t.filters.long : t.filters.short}
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>

            {/* Signal Counter */}
            <div className="signal-counter">
              {currentIndex + 1} / {filteredSignals.length}
            </div>
          </>
        ) : null}
      </div>

      {/* Confirm Modal */}
      {showConfirmModal && currentSignal && (
        <ConfirmTradeModal 
          signal={currentSignal}
          onConfirm={handleConfirmTrade}
          onCancel={handleCancelTrade}
        />
      )}
    </div>
  )
}

// Модальное окно подтверждения
interface ConfirmTradeModalProps {
  signal: Signal
  onConfirm: (amount: number) => void
  onCancel: () => void
}

const FREE_MARGIN = 300 // Свободная маржа пользователя (в будущем брать из контекста)
const PERCENT_BUTTONS = [5, 10, 20, 50, 100]

function ConfirmTradeModal({ signal, onConfirm, onCancel }: ConfirmTradeModalProps) {
  const { t } = useLanguage()
  const [investAmount, setInvestAmount] = useState(15) // 5% по умолчанию
  const [inputValue, setInputValue] = useState('15.00')

  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  const tpPercent = ((signal.takeProfit - signal.entry) / signal.entry * 100).toFixed(1)
  const slPercent = ((signal.stopLoss - signal.entry) / signal.entry * 100).toFixed(1)

  // Обновление суммы через слайдер
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value)
    setInvestAmount(value)
    setInputValue(value.toFixed(2))
  }

  // Обновление суммы через инпут
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    
    const numValue = parseFloat(value)
    if (!isNaN(numValue) && numValue >= 0 && numValue <= FREE_MARGIN) {
      setInvestAmount(numValue)
    }
  }

  const handleInputBlur = () => {
    const numValue = parseFloat(inputValue)
    if (isNaN(numValue) || numValue < 1) {
      setInvestAmount(1)
      setInputValue('1.00')
    } else if (numValue > FREE_MARGIN) {
      setInvestAmount(FREE_MARGIN)
      setInputValue(FREE_MARGIN.toFixed(2))
    } else {
      setInputValue(numValue.toFixed(2))
    }
  }

  // Выбор процента от маржи
  const handlePercentClick = (percent: number) => {
    const amount = (FREE_MARGIN * percent) / 100
    setInvestAmount(amount)
    setInputValue(amount.toFixed(2))
  }

  // Текущий процент от маржи
  const currentPercent = ((investAmount / FREE_MARGIN) * 100).toFixed(0)

  // Потенциальная прибыль и убыток
  const potentialProfit = (investAmount * parseFloat(tpPercent) / 100).toFixed(2)
  const potentialLoss = (investAmount * Math.abs(parseFloat(slPercent)) / 100).toFixed(2)

  return (
    <div className="confirm-modal-overlay" onClick={onCancel}>
      <div className="confirm-modal" onClick={e => e.stopPropagation()}>
        <div className="confirm-modal-header">
          <h2>{t.signalsPage.openTrade}</h2>
          <p className="confirm-subtitle">{t.signalsPage.checkParams}</p>
        </div>

        <div className="confirm-modal-body">
          {/* Signal Info */}
          <div className="confirm-signal-info">
            <div className="confirm-agent">
              <span className="confirm-avatar">{signal.agentAvatar}</span>
              <span className="confirm-agent-name">{signal.agentName}</span>
            </div>
            <span className={`confirm-direction ${signal.direction}`}>
              {signal.direction === 'buy' ? `${t.filters.long.toUpperCase()} ↑` : `${t.filters.short.toUpperCase()} ↓`}
            </span>
          </div>

          {/* Trade Parameters */}
          <div className="confirm-params">
            <div className="confirm-param">
              <span className="param-label">{t.filters.pair}</span>
              <span className="param-value">{signal.pair}</span>
            </div>
            <div className="confirm-param">
              <span className="param-label">{t.signals.entryPrice}</span>
              <span className="param-value">{formatPrice(signal.entry)}</span>
            </div>
            <div className="confirm-param">
              <span className="param-label">{t.trade.takeProfit}</span>
              <span className="param-value tp">{formatPrice(signal.takeProfit)} (+{tpPercent}%)</span>
            </div>
            <div className="confirm-param">
              <span className="param-label">{t.trade.stopLoss}</span>
              <span className="param-value sl">{formatPrice(signal.stopLoss)} ({slPercent}%)</span>
            </div>
          </div>

          {/* Investment Amount Section */}
          <div className="invest-section">
            <div className="invest-header">
              <span className="invest-label">{t.trade.investmentAmount}</span>
              <span className="invest-margin">{t.trade.freeMargin}: {FREE_MARGIN} USDT</span>
            </div>

            {/* Input + Slider */}
            <div className="invest-input-row">
              <div className="invest-input-wrapper">
                <input
                  type="number"
                  className="invest-input"
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  min="1"
                  max={FREE_MARGIN}
                  step="0.01"
                />
                <span className="invest-currency">USDT</span>
              </div>
              <span className="invest-percent">{currentPercent}%</span>
            </div>

            {/* Slider */}
            <div className="invest-slider-wrapper">
              <input
                type="range"
                className="invest-slider"
                min="1"
                max={FREE_MARGIN}
                step="1"
                value={investAmount}
                onChange={handleSliderChange}
              />
              <div className="slider-track">
                <div 
                  className="slider-fill" 
                  style={{ width: `${(investAmount / FREE_MARGIN) * 100}%` }}
                />
              </div>
            </div>

            {/* Percent Buttons */}
            <div className="invest-percent-btns">
              {PERCENT_BUTTONS.map(percent => (
                <button
                  key={percent}
                  className={`percent-btn ${Math.round((investAmount / FREE_MARGIN) * 100) === percent ? 'active' : ''}`}
                  onClick={() => handlePercentClick(percent)}
                >
                  {percent}%
                </button>
              ))}
            </div>

            {/* Potential PnL */}
            <div className="invest-pnl">
              <div className="pnl-item profit">
                <span className="pnl-label">{t.trade.potentialProfit}</span>
                <span className="pnl-value">+{potentialProfit} USDT</span>
              </div>
              <div className="pnl-item loss">
                <span className="pnl-label">{t.trade.potentialLoss}</span>
                <span className="pnl-value">-{potentialLoss} USDT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="confirm-modal-actions">
          <button className="confirm-btn cancel" onClick={onCancel}>
            <X size={18} />
            {t.signalsPage.cancel}
          </button>
          <button className={`confirm-btn confirm ${signal.direction}`} onClick={() => onConfirm(investAmount)}>
            <Check size={18} />
            {t.signalsPage.confirmTrade}
          </button>
        </div>
      </div>
    </div>
  )
}

export default SignalsPage
