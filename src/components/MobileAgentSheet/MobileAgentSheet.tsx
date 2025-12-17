import { useState } from 'react'
import { X, Bot, MessageCircle } from 'lucide-react'
import { Agent } from '../../types/agent'
import { availableAgents } from '../../data/agents'
import { useLanguage } from '../../context/LanguageContext'
import './MobileAgentSheet.css'

interface MobileAgentSheetProps {
  isOpen: boolean
  onClose: () => void
  activeAgents: Agent[]
  onAddAgent: (agent: Agent) => void
  onOpenChat: (agent: Agent) => void
}

function MobileAgentSheet({ 
  isOpen, 
  onClose, 
  activeAgents, 
  onAddAgent,
  onOpenChat 
}: MobileAgentSheetProps) {
  const { t } = useLanguage()
  const [view, setView] = useState<'list' | 'marketplace'>('list')
  
  if (!isOpen) return null

  const activeAgentIds = activeAgents.map(a => a.id)

  const handleAgentClick = (agent: Agent) => {
    // Если агент уже добавлен — открываем чат
    if (activeAgentIds.includes(agent.id)) {
      onOpenChat(agent)
      onClose()
    } else {
      // Если нет — добавляем и открываем чат
      onAddAgent(agent)
      onOpenChat(agent)
      onClose()
    }
  }

  return (
    <div className="mobile-sheet-overlay" onClick={onClose}>
      <div className="mobile-sheet" onClick={e => e.stopPropagation()}>
        {/* Handle для свайпа */}
        <div className="sheet-handle"></div>
        
        {/* Header */}
        <div className="sheet-header">
          <h3>AI Agents</h3>
          <button className="sheet-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="sheet-tabs">
          <button 
            className={`sheet-tab ${view === 'list' ? 'active' : ''}`}
            onClick={() => setView('list')}
          >
            {t.agents.myAgents} ({activeAgents.length})
          </button>
          <button 
            className={`sheet-tab ${view === 'marketplace' ? 'active' : ''}`}
            onClick={() => setView('marketplace')}
          >
            {t.agents.marketplace}
          </button>
        </div>

        {/* Content */}
        <div className="sheet-content">
          {view === 'list' ? (
            // Мои агенты
            activeAgents.length > 0 ? (
              <div className="agent-list">
                {activeAgents.map(agent => (
                  <div 
                    key={agent.id} 
                    className="agent-item"
                    onClick={() => handleAgentClick(agent)}
                  >
                    <div className="agent-avatar">{agent.avatar}</div>
                    <div className="agent-info">
                      <span className="agent-name">{agent.name}</span>
                      <span className="agent-desc">{agent.description}</span>
                    </div>
                    <MessageCircle size={20} className="agent-chat-icon" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-agents">
                <Bot size={48} />
                <p>{t.agents.noAgents}</p>
                <button 
                  className="add-agent-btn"
                  onClick={() => setView('marketplace')}
                >
                  {t.agents.selectAgent}
                </button>
              </div>
            )
          ) : (
            // Маркетплейс
            <div className="agent-list">
              {availableAgents.map(agent => (
                <div 
                  key={agent.id} 
                  className={`agent-item ${activeAgentIds.includes(agent.id) ? 'added' : ''}`}
                  onClick={() => handleAgentClick(agent)}
                >
                  <div className="agent-avatar">{agent.avatar}</div>
                  <div className="agent-info">
                    <span className="agent-name">{agent.name}</span>
                    <span className="agent-stats">
                      P&L: <span className={agent.stats.pnl.includes('+') ? 'positive' : ''}>
                        {agent.stats.pnl}
                      </span>
                    </span>
                  </div>
                  {activeAgentIds.includes(agent.id) ? (
                    <span className="agent-badge added">{t.agents.added}</span>
                  ) : (
                    <span className="agent-badge add">{t.agents.addAgent}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MobileAgentSheet

