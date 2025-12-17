import { useState } from 'react'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import Chart from './components/Chart/Chart'
import TradePanelForm from './components/TradePanel/TradePanelForm'
import SignalsSection from './components/TradePanel/SignalsSection'
import BottomPanel from './components/BottomPanel/BottomPanel'
import AgentModal from './components/AgentModal/AgentModal'
import AgentChat from './components/AgentChat/AgentChat'
import MobileAgentSheet from './components/MobileAgentSheet/MobileAgentSheet'
import SignalsPage from './pages/SignalsPage/SignalsPage'
import { useLanguage } from './context/LanguageContext'
import { Agent } from './types/agent'
import './styles/layout.css'

export type PageType = 'trade' | 'signals' | 'top-traders'

function App() {
  const { t } = useLanguage()
  // Текущая страница
  const [currentPage, setCurrentPage] = useState<PageType>('trade')
  // Активные агенты (добавленные в сайдбар)
  const [activeAgents, setActiveAgents] = useState<Agent[]>([])
  // Модальное окно выбора агента
  const [isModalOpen, setIsModalOpen] = useState(false)
  // Текущий открытый чат с агентом
  const [chatAgent, setChatAgent] = useState<Agent | null>(null)
  // Мобильный переключатель: позиции или сигналы
  const [mobileTab, setMobileTab] = useState<'positions' | 'signals'>('positions')
  // Мобильный оверлей с агентами
  const [isMobileAgentSheetOpen, setIsMobileAgentSheetOpen] = useState(false)

  const handleAddAgent = (agent: Agent) => {
    if (!activeAgents.find(a => a.id === agent.id)) {
      setActiveAgents([...activeAgents, agent])
    }
  }

  const handleSelectAgent = (agent: Agent) => {
    // Toggle: если чат с этим агентом уже открыт - закрываем
    if (chatAgent?.id === agent.id) {
      setChatAgent(null)
    } else {
      setChatAgent(agent)
    }
  }

  const handleCloseChat = () => {
    setChatAgent(null)
  }

  return (
    <div className="app">
      <Header 
        agentCount={activeAgents.length}
        onOpenAgents={() => setIsMobileAgentSheetOpen(true)}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />
      <div className="main-content">
        <Sidebar 
          agents={activeAgents}
          onAddAgent={() => setIsModalOpen(true)}
          onSelectAgent={handleSelectAgent}
        />
        
        {/* Страница Signals */}
        {currentPage === 'signals' && <SignalsPage />}
        
        {/* Страница Trade (основная) */}
        {currentPage === 'trade' && (
          <div className="content-grid">
            {/* Первый экран: График + Торговая панель */}
            <div className="first-screen">
              <div className="chart-area">
                <Chart />
              </div>
              <aside className="trade-panel-area">
                <div className="trade-panel-top-bar">
                  <div className="balance-info-header">
                    <div className="balance-item-header">
                      <span className="balance-label-header">{t.trade.balance}:</span>
                      <span className="balance-value-header">1,000 USDT</span>
                    </div>
                    <div className="balance-item-header">
                      <span className="balance-label-header">{t.trade.freeMargin}:</span>
                      <span className="balance-value-header">300 USDT</span>
                    </div>
                  </div>
                </div>
                <TradePanelForm />
              </aside>
            </div>
            
            {/* Второй экран: Позиции + Сигналы */}
            <div className="second-screen">
              {/* Мобильные табы */}
              <div className="mobile-section-tabs">
                <button 
                  className={`mobile-section-tab ${mobileTab === 'positions' ? 'active' : ''}`}
                  onClick={() => setMobileTab('positions')}
                >
                  {t.positions.activeOrders}
                </button>
                <button 
                  className={`mobile-section-tab ${mobileTab === 'signals' ? 'active' : ''}`}
                  onClick={() => setMobileTab('signals')}
                >
                  {t.signals.title}
                </button>
              </div>
              
              <div className={`bottom-area ${mobileTab === 'positions' ? 'mobile-active' : 'mobile-hidden'}`}>
                <BottomPanel />
              </div>
              <div className={`signals-area ${mobileTab === 'signals' ? 'mobile-active' : 'mobile-hidden'}`}>
                <SignalsSection />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Модальное окно выбора агента */}
      <AgentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectAgent={handleAddAgent}
        activeAgents={activeAgents}
      />

      {/* Чат с агентом */}
      {chatAgent && (
        <AgentChat
          agent={chatAgent}
          onClose={handleCloseChat}
        />
      )}

      {/* Мобильный оверлей с агентами */}
      <MobileAgentSheet
        isOpen={isMobileAgentSheetOpen}
        onClose={() => setIsMobileAgentSheetOpen(false)}
        activeAgents={activeAgents}
        onAddAgent={handleAddAgent}
        onOpenChat={handleSelectAgent}
      />
    </div>
  )
}

export default App
