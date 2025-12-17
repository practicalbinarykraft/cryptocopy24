import TradePanelForm from './TradePanelForm'
import SignalsSection from './SignalsSection'
import './TradePanel.css'

function TradePanel() {
  return (
    <aside className="trade-panel">
      <div className="trade-panel-top-bar"></div>
      <TradePanelForm />
      <SignalsSection />
    </aside>
  )
}

export default TradePanel
