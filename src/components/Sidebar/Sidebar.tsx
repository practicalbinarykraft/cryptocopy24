import { Plus } from 'lucide-react'
import { Agent } from '../../types/agent'
import './Sidebar.css'

interface SidebarProps {
  agents: Agent[]
  onAddAgent: () => void
  onSelectAgent: (agent: Agent) => void
}

function Sidebar({ agents, onAddAgent, onSelectAgent }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">AI</div>
      </div>
      
      <div className="sidebar-agents">
        {agents.map(agent => (
          <button
            key={agent.id}
            className="agent-avatar-btn"
            onClick={() => onSelectAgent(agent)}
            title={agent.name}
          >
            <div className="sidebar-agent-avatar">
              <span>{agent.avatar}</span>
            </div>
          </button>
        ))}
        
        <button 
          className="add-agent-btn"
          onClick={onAddAgent}
          title="Добавить агента"
        >
          <div className="add-agent-btn-inner">
            <Plus size={22} />
          </div>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
