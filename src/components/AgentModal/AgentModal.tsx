import { useState } from 'react'
import { X } from 'lucide-react'
import { Agent } from '../../types/agent'
import { availableAgents } from '../../data/agents'
import CreateAgentModal from '../CreateAgentModal/CreateAgentModal'
import './AgentModal.css'

interface AgentModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectAgent: (agent: Agent) => void
  activeAgents: Agent[]
}

function AgentModal({ isOpen, onClose, onSelectAgent, activeAgents }: AgentModalProps) {
  const [tab, setTab] = useState<'marketplace' | 'my'>('marketplace')
  const [showCreateModal, setShowCreateModal] = useState(false)
  
  if (!isOpen) return null
  
  const activeAgentIds = activeAgents.map(a => a.id)

  const handleAddAgent = (agent: Agent) => {
    if (!activeAgentIds.includes(agent.id)) {
      onSelectAgent(agent)
    }
    onClose()
  }

  // Если открыто окно создания агента
  if (showCreateModal) {
    return (
      <CreateAgentModal
        isOpen={true}
        onClose={onClose}
        onBack={() => setShowCreateModal(false)}
      />
    )
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Агенты</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="modal-tabs">
          <button 
            className={`modal-tab ${tab === 'marketplace' ? 'active' : ''}`}
            onClick={() => setTab('marketplace')}
          >
            Маркетплейс
          </button>
          <button 
            className={`modal-tab ${tab === 'my' ? 'active' : ''}`}
            onClick={() => setTab('my')}
          >
            Мои агенты
          </button>
        </div>
        
        <div className="modal-body">
          <div className="agents-promo">
            <h3>Примеры AI-агентов</h3>
            <p>Вдохновляйтесь нашими шаблонами. И создавайте своих собственных AI-агентов в два клика.</p>
            <button 
              className="create-agent-btn"
              onClick={() => setShowCreateModal(true)}
            >
              Создать агента
            </button>
          </div>
          
          <div className="agents-list">
            {availableAgents.map(agent => (
              <div 
                key={agent.id} 
                className={`agent-card ${activeAgentIds.includes(agent.id) ? 'added' : ''}`}
                onClick={() => handleAddAgent(agent)}
              >
                <div className="agent-card-avatar">
                  <span>{agent.avatar}</span>
                </div>
                <div className="agent-card-info">
                  <h4>{agent.name}</h4>
                  <span className="agent-community">
                    <span className="community-icon">W</span>
                    {agent.community}
                  </span>
                </div>
                <div className="agent-card-stats">
                  <div className="stat">
                    <span className="stat-label">Оборот, $</span>
                    <span className="stat-value">{agent.stats.volume}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Трейдеры</span>
                    <span className="stat-value">{agent.stats.traders}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">P&L</span>
                    <span className={`stat-value ${agent.stats.pnl.includes('+') ? 'positive' : ''}`}>
                      {agent.stats.pnl}
                    </span>
                  </div>
                </div>
                {activeAgentIds.includes(agent.id) && (
                  <div className="agent-added-badge">Добавлен</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AgentModal
