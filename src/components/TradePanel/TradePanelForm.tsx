import { useState, useEffect } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { useTrade } from '../../context/TradeContext'
import { useLanguage } from '../../context/LanguageContext'
import './TradePanel.css'

const FREE_MARGIN = 300
const PERCENT_BUTTONS = [5, 10, 20, 50, 100]

function TradePanelForm() {
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit')
  const [price, setPrice] = useState('98351.7')
  const [investment, setInvestment] = useState(15)
  const [investmentInput, setInvestmentInput] = useState('15.00')
  const [showTpSl, setShowTpSl] = useState(true)
  const [oneClick, setOneClick] = useState(false)
  const [tpPrice, setTpPrice] = useState('')
  const [slPrice, setSlPrice] = useState('')
  const [highlightedBtn, setHighlightedBtn] = useState<'buy' | 'sell' | null>(null)

  const { copiedSignal, clearCopiedSignal } = useTrade()
  const { t } = useLanguage()

  // Применяем данные из скопированного сигнала
  useEffect(() => {
    if (copiedSignal) {
      setPrice(copiedSignal.price)
      setTpPrice(copiedSignal.tpPrice)
      setSlPrice(copiedSignal.slPrice)
      setShowTpSl(true)
      setHighlightedBtn(copiedSignal.direction)

      // Убираем мигание через 5 секунд
      const timeout = setTimeout(() => {
        setHighlightedBtn(null)
      }, 5000)

      return () => clearTimeout(timeout)
    }
  }, [copiedSignal])

  const handleTrade = (direction: 'buy' | 'sell') => {
    console.log('Trade:', direction, { price, tpPrice, slPrice, investment })
    setHighlightedBtn(null)
    clearCopiedSignal()
  }

  const incrementPrice = () => setPrice((prev) => (parseFloat(prev) + 0.1).toFixed(1))
  const decrementPrice = () => setPrice((prev) => (parseFloat(prev) - 0.1).toFixed(1))

  return (
    <div className="trade-form">
      <div className="trade-form-content">
        {/* Order Type Selector */}
        <div className="order-type-selector">
        <button 
          className={`order-type-btn ${orderType === 'limit' ? 'active' : ''}`}
          onClick={() => setOrderType('limit')}
        >
          {t.trade.limit}
        </button>
        <button 
          className={`order-type-btn ${orderType === 'market' ? 'active' : ''}`}
          onClick={() => setOrderType('market')}
        >
          {t.trade.market}
        </button>
      </div>

      {/* Price Input */}
      <div className="form-group">
        <label className="form-label">{t.trade.price} (USDT)</label>
        <div className="input-with-arrows">
          <input 
            type="text" 
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="form-input"
            disabled={orderType === 'market'}
          />
          <div className="arrow-buttons">
            <button className="arrow-btn" onClick={incrementPrice} disabled={orderType === 'market'}>
              <ChevronUp size={14} />
            </button>
            <button className="arrow-btn" onClick={decrementPrice} disabled={orderType === 'market'}>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Investment Section */}
      <div className="invest-section-panel">
        <div className="invest-header">
          <span className="invest-label">{t.trade.investmentAmount}</span>
          <span className="invest-margin">{t.trade.freeMargin}: {FREE_MARGIN} USDT</span>
        </div>

        <div className="invest-input-row">
          <div className="invest-input-wrapper">
            <input
              type="number"
              className="invest-input"
              value={investmentInput}
              onChange={(e) => {
                setInvestmentInput(e.target.value)
                const num = parseFloat(e.target.value)
                if (!isNaN(num) && num >= 0 && num <= FREE_MARGIN) {
                  setInvestment(num)
                }
              }}
              onBlur={() => {
                const num = parseFloat(investmentInput)
                if (isNaN(num) || num < 1) {
                  setInvestment(1)
                  setInvestmentInput('1.00')
                } else if (num > FREE_MARGIN) {
                  setInvestment(FREE_MARGIN)
                  setInvestmentInput(FREE_MARGIN.toFixed(2))
                } else {
                  setInvestmentInput(num.toFixed(2))
                }
              }}
              min="1"
              max={FREE_MARGIN}
              step="0.01"
            />
            <span className="invest-currency">USDT</span>
          </div>
          <span className="invest-percent">{Math.round((investment / FREE_MARGIN) * 100)}%</span>
        </div>

        <div className="invest-slider-wrapper">
          <input
            type="range"
            className="invest-slider"
            min="1"
            max={FREE_MARGIN}
            step="1"
            value={investment}
            onChange={(e) => {
              const val = parseFloat(e.target.value)
              setInvestment(val)
              setInvestmentInput(val.toFixed(2))
            }}
          />
          <div className="slider-track">
            <div 
              className="slider-fill" 
              style={{ width: `${(investment / FREE_MARGIN) * 100}%` }}
            />
          </div>
        </div>

        <div className="invest-percent-btns">
          {PERCENT_BUTTONS.map(percent => {
            const amount = (FREE_MARGIN * percent) / 100
            return (
              <button
                key={percent}
                className={`percent-btn ${Math.round((investment / FREE_MARGIN) * 100) === percent ? 'active' : ''}`}
                onClick={() => {
                  setInvestment(amount)
                  setInvestmentInput(amount.toFixed(2))
                }}
              >
                {percent}%
              </button>
            )
          })}
        </div>
      </div>

      {/* Checkboxes */}
      <div className="trade-checkboxes">
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={oneClick}
            onChange={(e) => setOneClick(e.target.checked)}
          />
          <span>{t.trade.oneClick}</span>
        </label>
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={showTpSl}
            onChange={(e) => setShowTpSl(e.target.checked)}
          />
          <span>{t.trade.tpsl}</span>
        </label>
      </div>

      {/* TP/SL Fields + PnL */}
      {showTpSl && (
        <div className="tpsl-section">
          <div className="tpsl-columns">
            {/* TP Column */}
            <div className="tpsl-column">
              <label className="tpsl-label">{t.trade.takeProfit} (USDT)</label>
              <input 
                type="text" 
                value={tpPrice}
                onChange={(e) => setTpPrice(e.target.value)}
                placeholder="TP"
                className="tpsl-input"
              />
              <div className="pnl-box profit">
                <span className="pnl-label">{t.trade.potentialProfit}</span>
                <span className="pnl-value">+{(investment * 0.059).toFixed(2)} USDT</span>
              </div>
            </div>

            {/* SL Column */}
            <div className="tpsl-column">
              <label className="tpsl-label">{t.trade.stopLoss} (USDT)</label>
              <input 
                type="text" 
                value={slPrice}
                onChange={(e) => setSlPrice(e.target.value)}
                placeholder="SL"
                className="tpsl-input"
              />
              <div className="pnl-box loss">
                <span className="pnl-label">{t.trade.potentialLoss}</span>
                <span className="pnl-value">-{(investment * 0.042).toFixed(2)} USDT</span>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>

      {/* Action Buttons - Fixed at bottom */}
      <div className="trade-form-actions">
        <div className="trade-actions">
          <button 
            className={`trade-btn buy ${highlightedBtn === 'buy' ? 'pulse' : ''}`}
            onClick={() => handleTrade('buy')}
          >
            {t.trade.buy}
          </button>
          <button 
            className={`trade-btn sell ${highlightedBtn === 'sell' ? 'pulse' : ''}`}
            onClick={() => handleTrade('sell')}
          >
            {t.trade.sell}
          </button>
        </div>
      </div>
    </div>
  )
}

export default TradePanelForm
