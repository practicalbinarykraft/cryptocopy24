import { 
  RefreshCw, 
  Settings, 
  Maximize2, 
  Camera,
  ChevronDown
} from 'lucide-react'
import './Chart.css'

const timeframes = ['1m', '5m', '15m', '1H', '4H', '1D', '1W']

function ChartToolbar() {
  return (
    <div className="chart-toolbar">
      <div className="toolbar-left">
        <div className="timeframe-selector">
          {timeframes.map((tf, idx) => (
            <button 
              key={tf} 
              className={`timeframe-btn ${idx === 0 ? 'active' : ''}`}
            >
              {tf}
            </button>
          ))}
          <button className="timeframe-btn dropdown">
            <ChevronDown size={14} />
          </button>
        </div>
        
        <button className="toolbar-btn">
          <span className="indicator-icon">fx</span>
          <span>Indicators</span>
        </button>
      </div>
      
      <div className="toolbar-right">
        <div className="ohlc-data">
          <span className="ohlc-label">Bitcoin · BTCUSD</span>
          <span className="ohlc-dot">●</span>
          <span className="ohlc-item">O<span className="ohlc-value">86157.11</span></span>
          <span className="ohlc-item">H<span className="ohlc-value">86169.81</span></span>
          <span className="ohlc-item">L<span className="ohlc-value">86157.11</span></span>
          <span className="ohlc-item">C<span className="ohlc-value text-green">86167.50</span></span>
          <span className="ohlc-item text-green">+14.79 (+0.02%)</span>
          <span className="ohlc-item">Vol<span className="ohlc-value text-green">0.2</span></span>
        </div>
        
        <div className="toolbar-actions">
          <button className="toolbar-icon-btn"><RefreshCw size={16} /></button>
          <button className="toolbar-icon-btn"><Settings size={16} /></button>
          <button className="toolbar-icon-btn"><Maximize2 size={16} /></button>
          <button className="toolbar-icon-btn"><Camera size={16} /></button>
        </div>
      </div>
    </div>
  )
}

export default ChartToolbar

