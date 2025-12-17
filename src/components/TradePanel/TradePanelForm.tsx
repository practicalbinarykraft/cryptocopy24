import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import './TradePanel.css'

function TradePanelForm() {
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit')
  const [price, setPrice] = useState('98351.7')
  const [investment, setInvestment] = useState(0)
  const [showTpSl, setShowTpSl] = useState(true)
  const [oneClick, setOneClick] = useState(false)
  const [tpPrice, setTpPrice] = useState('')
  const [tpProfit, setTpProfit] = useState('')
  const [slPrice, setSlPrice] = useState('')
  const [slProfit, setSlProfit] = useState('')

  const maxLimit = 1000

  const incrementPrice = () => setPrice((prev) => (parseFloat(prev) + 0.1).toFixed(1))
  const decrementPrice = () => setPrice((prev) => (parseFloat(prev) - 0.1).toFixed(1))

  return (
    <div className="trade-form">
      {/* Order Type Selector */}
      <div className="order-type-selector">
        <button 
          className={`order-type-btn ${orderType === 'limit' ? 'active' : ''}`}
          onClick={() => setOrderType('limit')}
        >
          Лимит
        </button>
        <button 
          className={`order-type-btn ${orderType === 'market' ? 'active' : ''}`}
          onClick={() => setOrderType('market')}
        >
          Маркет
        </button>
      </div>

      {/* Price Input */}
      <div className="form-group">
        <label className="form-label">Цена (USDT)</label>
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

      {/* Investment Input */}
      <div className="form-group">
        <label className="form-label">Инвестиция</label>
        <div className="input-with-arrows">
          <input 
            type="number" 
            value={investment}
            onChange={(e) => setInvestment(Number(e.target.value))}
            className="form-input"
            min="0"
            max={maxLimit}
          />
          <span className="input-suffix">USD</span>
          <div className="arrow-buttons">
            <button className="arrow-btn" onClick={() => setInvestment(v => Math.min(maxLimit, v + 10))}>
              <ChevronUp size={14} />
            </button>
            <button className="arrow-btn" onClick={() => setInvestment(v => Math.max(0, v - 10))}>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
        <div className="slider-container">
          <input 
            type="range" 
            min="0" 
            max={maxLimit}
            value={investment}
            onChange={(e) => setInvestment(Number(e.target.value))}
            className="form-slider"
          />
          <div className="slider-labels">
            <span>0</span>
            <span>100%</span>
          </div>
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
          <span>Открыть в один клик</span>
        </label>
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={showTpSl}
            onChange={(e) => setShowTpSl(e.target.checked)}
          />
          <span>TP/SL</span>
        </label>
      </div>

      {/* TP/SL Fields */}
      {showTpSl && (
        <div className="tpsl-fields">
          <div className="tpsl-row">
            <div className="tpsl-field">
              <label className="tpsl-label">Цена триггера TP (USDT)</label>
              <div className="input-with-arrows small">
                <input 
                  type="text" 
                  value={tpPrice}
                  onChange={(e) => setTpPrice(e.target.value)}
                  placeholder="|"
                  className="form-input"
                />
                <div className="arrow-buttons">
                  <button className="arrow-btn"><ChevronUp size={12} /></button>
                  <button className="arrow-btn"><ChevronDown size={12} /></button>
                </div>
              </div>
            </div>
            <div className="tpsl-field">
              <label className="tpsl-label">Профит TP (USD)</label>
              <div className="input-with-arrows small">
                <input 
                  type="text" 
                  value={tpProfit}
                  onChange={(e) => setTpProfit(e.target.value)}
                  placeholder="|"
                  className="form-input"
                />
                <div className="arrow-buttons">
                  <button className="arrow-btn"><ChevronUp size={12} /></button>
                  <button className="arrow-btn"><ChevronDown size={12} /></button>
                </div>
              </div>
            </div>
          </div>
          <div className="tpsl-row">
            <div className="tpsl-field">
              <label className="tpsl-label">Цена триггера SL (USDT)</label>
              <div className="input-with-arrows small">
                <input 
                  type="text" 
                  value={slPrice}
                  onChange={(e) => setSlPrice(e.target.value)}
                  placeholder="|"
                  className="form-input"
                />
                <div className="arrow-buttons">
                  <button className="arrow-btn"><ChevronUp size={12} /></button>
                  <button className="arrow-btn"><ChevronDown size={12} /></button>
                </div>
              </div>
            </div>
            <div className="tpsl-field">
              <label className="tpsl-label">Профит SL (USD)</label>
              <div className="input-with-arrows small">
                <input 
                  type="text" 
                  value={slProfit}
                  onChange={(e) => setSlProfit(e.target.value)}
                  placeholder="|"
                  className="form-input"
                />
                <div className="arrow-buttons">
                  <button className="arrow-btn"><ChevronUp size={12} /></button>
                  <button className="arrow-btn"><ChevronDown size={12} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="trade-actions">
        <button className="trade-btn buy">
          Buy
        </button>
        <button className="trade-btn sell">
          Sell
        </button>
      </div>
    </div>
  )
}

export default TradePanelForm
