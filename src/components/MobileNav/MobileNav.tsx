import { Home, List, BarChart3, Wallet, User } from 'lucide-react';
import { useState } from 'react';
import './MobileNav.css';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: <Home size={22} /> },
  { id: 'pairs', label: 'Pairs', icon: <List size={22} /> },
  { id: 'trade', label: 'Trade', icon: <BarChart3 size={24} /> },
  { id: 'finance', label: 'Finance', icon: <Wallet size={22} /> },
  { id: 'accounts', label: 'Accounts', icon: <User size={22} /> },
];

export const MobileNav = () => {
  const [activeTab, setActiveTab] = useState('trade');

  return (
    <nav className="mobile-nav">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`mobile-nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          <div className={`mobile-nav-icon ${item.id === 'trade' ? 'trade-icon' : ''}`}>
            {item.icon}
          </div>
          <span className="mobile-nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

