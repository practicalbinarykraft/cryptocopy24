import { useState } from 'react'
import { 
  Menu,
  ChevronDown,
  ChevronUp,
  Bot,
  Sun,
  Moon,
  Download
} from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useLanguage } from '../../context/LanguageContext'
import { Language } from '../../i18n/translations'
import { PageType } from '../../App'
import './Header.css'

const languages: { id: Language; flagUrl: string; label: string }[] = [
  { id: 'ru', flagUrl: 'https://flagcdn.com/w40/ru.png', label: 'Русский' },
  { id: 'en', flagUrl: 'https://flagcdn.com/w40/gb.png', label: 'English' },
]

type NavItemId = 'dashboard' | 'profile' | 'accounts' | 'finance' | 'platform'

const navItemsConfig: { id: NavItemId; hasDropdown: boolean }[] = [
  { id: 'dashboard', hasDropdown: false },
  { id: 'profile', hasDropdown: true },
  { id: 'accounts', hasDropdown: true },
  { id: 'finance', hasDropdown: true },
  { id: 'platform', hasDropdown: true },
]

type PlatformMenuItem = 'trade' | 'signals' | 'topTraders'

const platformMenuItemsConfig: { id: PageType; labelKey: PlatformMenuItem }[] = [
  { id: 'trade', labelKey: 'trade' },
  { id: 'signals', labelKey: 'signals' },
  { id: 'top-traders', labelKey: 'topTraders' },
]

interface HeaderProps {
  agentCount?: number
  onOpenAgents?: () => void
  currentPage?: PageType
  onNavigate?: (page: PageType) => void
}

function Header({ agentCount = 0, onOpenAgents, currentPage = 'trade', onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [showLangMenu, setShowLangMenu] = useState(false)

  const currentLanguage = languages.find(l => l.id === language)

  const handleLanguageChange = (langId: Language) => {
    setLanguage(langId)
    setShowLangMenu(false)
  }

  const handleInstallApp = () => {
    // PWA install logic
    console.log('Install web app')
  }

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
          {navItemsConfig.map(item => (
            <div key={item.id} className="nav-item-wrapper">
              <button 
                className={`nav-item ${openDropdown === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id, item.hasDropdown)}
              >
                {t.nav[item.id]}
                {item.hasDropdown && (
                  openDropdown === item.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                )}
              </button>
              
              {/* Platform Dropdown */}
              {item.id === 'platform' && openDropdown === 'platform' && (
                <div className="nav-dropdown">
                  {platformMenuItemsConfig.map(menuItem => (
                    <button
                      key={menuItem.id}
                      className="nav-dropdown-item"
                      onClick={() => handleDropdownItemClick(menuItem.id)}
                    >
                      {t.nav[menuItem.labelKey]}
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

        {/* Install Web App Button */}
        <button className="install-app-btn" onClick={handleInstallApp}>
          <Download size={16} />
          <span>{t.header.installApp}</span>
        </button>

        {/* Theme Toggle */}
        <div className="theme-toggle">
          <button 
            className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
            onClick={() => toggleTheme()}
          >
            <Sun size={16} />
            <span>{t.header.light}</span>
          </button>
          <button 
            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => toggleTheme()}
          >
            <Moon size={16} />
            <span>{t.header.dark}</span>
          </button>
        </div>

        {/* Language Selector */}
        <div className="lang-selector">
          <button 
            className="lang-flag-btn"
            onClick={() => setShowLangMenu(!showLangMenu)}
          >
            <img 
              src={currentLanguage?.flagUrl} 
              alt={currentLanguage?.label}
              className="flag-img"
            />
          </button>
          
          {showLangMenu && (
            <div className="lang-dropdown">
              {languages.map(lang => (
                <button
                  key={lang.id}
                  className={`lang-option ${language === lang.id ? 'active' : ''}`}
                  onClick={() => handleLanguageChange(lang.id)}
                >
                  <img src={lang.flagUrl} alt={lang.label} className="flag-img-small" />
                  <span className="lang-label">{lang.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header

