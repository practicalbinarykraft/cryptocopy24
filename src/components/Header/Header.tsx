import { useState } from 'react'
import { 
  Menu,
  ChevronDown,
  ChevronUp,
  Bot,
  Sun,
  Moon
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { PageType } from '../../App'
import './Header.css'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', hasDropdown: false },
  { id: 'profile', label: 'Profile', hasDropdown: true },
  { id: 'accounts', label: 'Accounts', hasDropdown: true },
  { id: 'finance', label: 'Finance', hasDropdown: true },
  { id: 'platform', label: 'Platform', hasDropdown: true },
]

const platformMenuItems: { id: PageType; label: string }[] = [
  { id: 'trade', label: 'Trade' },
  { id: 'signals', label: 'Signals' },
  { id: 'top-traders', label: 'Top traders' },
]

interface HeaderProps {
  agentCount?: number
  onOpenAgents?: () => void
  currentPage?: PageType
  onNavigate?: (page: PageType) => void
}

function Header({ agentCount = 0, onOpenAgents, currentPage = 'trade', onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const handleNavClick = (itemId: string, hasDropdown: boolean) => {
    if (hasDropdown) {
      setOpenDropdown(openDropdown === itemId ? null : itemId)
    }
  }

  const handleDropdownItemClick = (itemId: PageType) => {
    if (onNavigate) {
      onNavigate(itemId)
    }
    setOpenDropdown(null)
  }

  return (
    <header className="header">
      <div className="header-left">
        {/* Logo */}
        <div className="logo">
          <span className="logo-text">YOUR LOGO</span>
        </div>

        {/* Navigation */}
        <nav className="nav-menu">
          {navItems.map(item => (
            <div key={item.id} className="nav-item-wrapper">
              <button 
                className={`nav-item ${openDropdown === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id, item.hasDropdown)}
              >
                {item.label}
                {item.hasDropdown && (
                  openDropdown === item.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                )}
              </button>
              
              {/* Platform Dropdown */}
              {item.id === 'platform' && openDropdown === 'platform' && (
                <div className="nav-dropdown">
                  {platformMenuItems.map(menuItem => (
                    <button
                      key={menuItem.id}
                      className="nav-dropdown-item"
                      onClick={() => handleDropdownItemClick(menuItem.id)}
                    >
                      {menuItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        
        <button className="mobile-menu-btn">
          <Menu size={24} />
        </button>
      </div>
      
      <div className="header-right">
        {/* Mobile Agent Button */}
        {onOpenAgents && (
          <button className="mobile-agent-btn" onClick={onOpenAgents}>
            <Bot size={20} />
            {agentCount > 0 && <span className="agent-badge">{agentCount}</span>}
          </button>
        )}

        {/* Theme Toggle */}
        <div className="theme-toggle">
          <button 
            className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
            onClick={() => toggleTheme()}
            title="Светлая тема"
          >
            <Sun size={16} />
            <span>Light</span>
          </button>
          <button 
            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => toggleTheme()}
            title="Тёмная тема"
          >
            <Moon size={16} />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

