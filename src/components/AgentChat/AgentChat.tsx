import { useState } from 'react'
import { ChevronLeft, Send, MoreVertical } from 'lucide-react'
import { Agent, ChatMessage } from '../../types/agent'
import './AgentChat.css'

interface AgentChatProps {
  agent: Agent
  onClose: () => void
}

function AgentChat({ agent, onClose }: AgentChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'agent',
      content: 'Буду ждать! 🚀',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')

  const handleSend = () => {
    if (!inputValue.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages([...messages, newMessage])
    setInputValue('')

    // Имитация ответа агента
    setTimeout(() => {
      const agentResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: 'Анализирую рынок... Сейчас наблюдаю формирование паттерна. Рекомендую дождаться подтверждения сигнала.',
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, agentResponse])
    }, 1000)
  }

  return (
    <div className="chat-overlay">
      <div className="chat-panel">
        {/* Header */}
        <div className="chat-header">
          <button className="chat-collapse-btn" onClick={onClose}>
            <ChevronLeft size={20} />
          </button>
          <div className="chat-agent-info">
            <span className="chat-agent-avatar">{agent.avatar}</span>
            <span className="chat-agent-name">{agent.name}</span>
          </div>
          <button className="chat-menu-btn">
            <MoreVertical size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`chat-message ${msg.role}`}>
              {msg.content}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="chat-input-container">
          <input
            type="text"
            placeholder="Спросите о чём угодно..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="chat-input"
          />
          <span className="chat-beta-badge">Бета</span>
          <button 
            className="chat-send-btn"
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AgentChat

