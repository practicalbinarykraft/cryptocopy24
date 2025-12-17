import { useRef, useState } from 'react'
import { Asset, assets } from '../../data/assets'
import { useLanguage } from '../../context/LanguageContext'
import './AssetTabs.css'

interface AssetTabsProps {
  selectedAsset: Asset
  onSelectAsset: (asset: Asset) => void
}

// Популярные пары для табов
const favoriteSymbols = ['XRP', 'BTC', 'SOL', 'DOGE', 'ETH', 'BNB', 'USD', 'EUR', 'SAND']

function AssetTabs({ selectedAsset, onSelectAsset }: AssetTabsProps) {
  const { t } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Получаем assets для табов
  const tabAssets = favoriteSymbols.map(symbol => 
    assets.find(a => a.symbol === symbol) || { 
      id: symbol.toLowerCase(), 
      symbol, 
      name: symbol, 
      price: 0, 
      change: 0, 
      icon: '💰' 
    }
  )

  // Drag to scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollRef.current) return
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  return (
    <div className="asset-tabs-bar">
      <button className="asset-tab favorites-tab">
        {t.asset.favorites}
      </button>
      <div className="asset-tabs-divider"></div>
      <div 
        ref={scrollRef}
        className={`asset-tabs-scroll ${isDragging ? 'dragging' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {tabAssets.map(asset => (
          <button
            key={asset.id}
            className={`asset-tab ${selectedAsset.symbol === asset.symbol ? 'active' : ''}`}
            onClick={() => {
              if (isDragging) return
              const fullAsset = assets.find(a => a.symbol === asset.symbol)
              if (fullAsset) onSelectAsset(fullAsset)
            }}
          >
            {asset.symbol}USD
          </button>
        ))}
      </div>
    </div>
  )
}

export default AssetTabs

