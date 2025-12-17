import { signals } from '../../data/signals'
import SignalCard from './SignalCard'
import './SignalsSection.css'

function SignalsSection() {
  return (
    <div className="signals-section">
      <div className="signals-header">
        <h3>Сигналы AI</h3>
        <span className="signals-count">{signals.length}</span>
      </div>
      <div className="signals-list">
        {signals.map(signal => (
          <SignalCard key={signal.id} signal={signal} />
        ))}
      </div>
    </div>
  )
}

export default SignalsSection

