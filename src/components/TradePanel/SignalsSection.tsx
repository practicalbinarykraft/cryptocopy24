import { signals } from '../../data/signals'
import { useLanguage } from '../../context/LanguageContext'
import SignalCard from './SignalCard'
import './SignalsSection.css'

function SignalsSection() {
  const { t } = useLanguage()
  
  return (
    <div className="signals-section">
      <div className="signals-header">
        <h3>{t.signals.title}</h3>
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

