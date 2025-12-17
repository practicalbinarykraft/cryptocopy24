import { Star, ChevronDown } from 'lucide-react'
import { Asset } from '../../data/assets'
import { useLanguage } from '../../context/LanguageContext'
import './AssetInfoBar.css'

interface AssetInfoBarProps {
  selectedAsset: Asset
  onToggleAssetSelector: () => void
}

function AssetInfoBar({ selectedAsset, onToggleAssetSelector }: AssetInfoBarProps) {
  const { t } = useLanguage()
  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })
  }

  // Mock data для демонстрации
  const assetStats = {
    minimal24h: selectedAsset.price * 0.99,
    maximal24h: selectedAsset.price * 1.01,
    accountId: '#1000005',
    swapBuy: 0,
    swapSell: 0,
    spread: 0,
    leverage: '1:200'
  }

  return (
    <div className="asset-info-bar">
      {/* Asset Picker */}
      <div className="asset-picker" onClick={onToggleAssetSelector}>
        <div className="asset-icon">
          <span>{selectedAsset.icon}</span>
        </div>
        <span className="asset-symbol">{selectedAsset.symbol}USD</span>
        <ChevronDown size={16} className="asset-chevron" />
      </div>

      {/* Favorite Star */}
      <button className="favorite-btn active">
        <Star size={20} fill="currentColor" />
      </button>

      {/* Price */}
      <div className="asset-price-info">
        <span className={`asset-current-price ${selectedAsset.change >= 0 ? 'positive' : 'negative'}`}>
          {formatPrice(selectedAsset.price)}
        </span>
        <span className={`asset-change ${selectedAsset.change >= 0 ? 'positive' : 'negative'}`}>
          {selectedAsset.change >= 0 ? '+' : ''}{selectedAsset.change}%
        </span>
      </div>

      {/* Stats */}
      <div className="asset-stats">
        <div className="stat-item">
          <span className="stat-label">{t.asset.minimal24h}</span>
          <span className="stat-value">{formatPrice(assetStats.minimal24h)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t.asset.maximal24h}</span>
          <span className="stat-value">{formatPrice(assetStats.maximal24h)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t.asset.account}</span>
          <span className="stat-value">{assetStats.accountId}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t.positions.swapBuy}</span>
          <span className="stat-value">{assetStats.swapBuy}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t.positions.swapSell}</span>
          <span className="stat-value">{assetStats.swapSell}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t.asset.spread}</span>
          <span className="stat-value">{assetStats.spread}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">{t.asset.leverage}</span>
          <span className="stat-value">{assetStats.leverage}</span>
        </div>
      </div>
    </div>
  )
}

export default AssetInfoBar

