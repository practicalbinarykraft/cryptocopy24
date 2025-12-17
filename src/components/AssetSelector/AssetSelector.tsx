import { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { assets, categories, Asset } from '../../data/assets'
import './AssetSelector.css'

interface AssetSelectorProps {
  isOpen: boolean
  onClose: () => void
  onSelectAsset: (asset: Asset) => void
  selectedAsset: Asset | null
}

function AssetSelector({ isOpen, onClose, onSelectAsset, selectedAsset }: AssetSelectorProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [isDragging, setIsDragging] = useState(false)
  
  const panelRef = useRef<HTMLDivElement>(null)
  const categoriesRef = useRef<HTMLDivElement>(null)
  const startXRef = useRef(0)
  const scrollLeftRef = useRef(0)
  const hasDraggedRef = useRef(false) // Было ли реальное перемещение

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  // Drag to scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!categoriesRef.current) return
    setIsDragging(true)
    hasDraggedRef.current = false // Сбрасываем флаг
    startXRef.current = e.pageX - categoriesRef.current.offsetLeft
    scrollLeftRef.current = categoriesRef.current.scrollLeft
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !categoriesRef.current) return
    e.preventDefault()
    const x = e.pageX - categoriesRef.current.offsetLeft
    const walk = (x - startXRef.current) * 2
    
    // Если сдвинули больше 5px - считаем это драгом
    if (Math.abs(x - startXRef.current) > 5) {
      hasDraggedRef.current = true
    }
    
    categoriesRef.current.scrollLeft = scrollLeftRef.current - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  // Обработчик клика по категории
  const handleCategoryClick = (categoryId: string) => {
    // Если был драг - игнорируем клик
    if (hasDraggedRef.current) return
    setActiveCategory(categoryId)
  }

  if (!isOpen) return null

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.symbol.toLowerCase().includes(search.toLowerCase()) ||
                          asset.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'all' || asset.category.includes(activeCategory)
    return matchesSearch && matchesCategory
  })

  const handleSelect = (asset: Asset) => {
    onSelectAsset(asset)
    onClose()
  }

  const formatPrice = (price: number) => {
    if (price >= 1000) {
      return price.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }
    return price.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 6 })
  }

  return (
    <div className="asset-selector" ref={panelRef}>
      {/* Header with selected pair */}
      {selectedAsset && (
        <div className="asset-selector-header">
          <button className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
          <div className="selected-pair">
            <span className="pair-icon">{selectedAsset.icon}</span>
            <span className="pair-symbol">{selectedAsset.symbol}<span className="pair-quote">USD</span></span>
            <span className={`pair-price ${selectedAsset.change >= 0 ? 'positive' : 'negative'}`}>
              {formatPrice(selectedAsset.price)} {selectedAsset.change >= 0 ? '↑' : '↓'}{Math.abs(selectedAsset.change)}%
            </span>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="asset-search">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Найти актив или тикер"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Categories with drag-to-scroll */}
      <div 
        className={`asset-categories ${isDragging ? 'dragging' : ''}`}
        ref={categoriesRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Asset List */}
      <div className="asset-list">
        {filteredAssets.map(asset => (
          <div
            key={asset.id}
            className={`asset-item ${selectedAsset?.id === asset.id ? 'selected' : ''}`}
            onClick={() => handleSelect(asset)}
          >
            <div className="asset-info">
              <span className="asset-icon">{asset.icon}</span>
              <span className="asset-symbol">{asset.symbol}</span>
              {asset.leverage && (
                <span className="asset-leverage">×{asset.leverage}</span>
              )}
              {asset.isNew && (
                <span className="asset-badge new">Новое</span>
              )}
              {asset.isHot && (
                <span className="asset-badge hot">🔥</span>
              )}
            </div>
            <div className="asset-chart">
              {/* Mini chart placeholder */}
              <svg viewBox="0 0 60 24" className={asset.change >= 0 ? 'positive' : 'negative'}>
                <path
                  d={asset.change >= 0 
                    ? "M0,20 L10,18 L20,15 L30,12 L40,8 L50,5 L60,2"
                    : "M0,4 L10,6 L20,10 L30,12 L40,16 L50,19 L60,22"
                  }
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="asset-price-info">
              <span className="asset-price">{formatPrice(asset.price)}</span>
              <span className={`asset-change ${asset.change >= 0 ? 'positive' : 'negative'}`}>
                {asset.change >= 0 ? '↑' : '↓'}{Math.abs(asset.change)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AssetSelector
