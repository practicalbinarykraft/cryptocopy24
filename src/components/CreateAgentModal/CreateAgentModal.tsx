import { useState } from 'react'
import { ChevronLeft, X, ChevronRight, ChevronDown } from 'lucide-react'
import './CreateAgentModal.css'

interface CreateAgentModalProps {
  isOpen: boolean
  onClose: () => void
  onBack: () => void
}

const instruments = ['EMA', 'SMA', 'RSI', 'MACD', 'ADX', 'Bollinger Bands', 'ATR']
const templates = ['Тренд', 'Скальпинг', 'Свинг', 'DCA', 'Grid']

function CreateAgentModal({ isOpen, onClose, onBack }: CreateAgentModalProps) {
  const [activeTab, setActiveTab] = useState<'instruments' | 'templates'>('instruments')
  const [strategy, setStrategy] = useState('')
  const [selectedAsset, setSelectedAsset] = useState('')

  if (!isOpen) return null

  const handleSave = () => {
    // Здесь будет логика сохранения
    console.log('Saving strategy:', { selectedAsset, strategy })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="create-agent-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="create-agent-header">
          <button className="back-btn" onClick={onBack}>
            <ChevronLeft size={20} />
          </button>
          <h2>Стратегия агента</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="create-agent-content">
          {/* Assets Section */}
          <div className="form-section">
            <label className="section-label">Активы</label>
            <button className="select-assets-btn">
              <span>{selectedAsset || 'Выберите активы'}</span>
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Strategy Section */}
          <div className="form-section">
            <div className="strategy-header">
              <label className="section-label">Стратегия</label>
              <div className="strategy-tabs">
                <button 
                  className={`strategy-tab ${activeTab === 'instruments' ? 'active' : ''}`}
                  onClick={() => setActiveTab('instruments')}
                >
                  Инструменты
                  <ChevronDown size={14} />
                </button>
                <button 
                  className={`strategy-tab ${activeTab === 'templates' ? 'active' : ''}`}
                  onClick={() => setActiveTab('templates')}
                >
                  Шаблоны
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            {/* Quick Tags */}
            <div className="quick-tags">
              {activeTab === 'instruments' 
                ? instruments.map(item => (
                    <button 
                      key={item} 
                      className="quick-tag"
                      onClick={() => setStrategy(prev => prev + (prev ? ', ' : '') + item)}
                    >
                      {item}
                    </button>
                  ))
                : templates.map(item => (
                    <button 
                      key={item} 
                      className="quick-tag"
                      onClick={() => setStrategy(prev => prev + (prev ? '\n' : '') + `Шаблон: ${item}`)}
                    >
                      {item}
                    </button>
                  ))
              }
            </div>

            {/* Strategy Textarea */}
            <textarea
              className="strategy-textarea"
              placeholder="Опишите вашу стратегию"
              value={strategy}
              onChange={(e) => setStrategy(e.target.value)}
              rows={8}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="create-agent-footer">
          <button className="save-strategy-btn" onClick={handleSave}>
            Сохранить стратегию
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateAgentModal

