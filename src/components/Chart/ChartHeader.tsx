import { Plus } from 'lucide-react'
import { Asset } from '../../data/assets'
import AssetSelector from '../AssetSelector/AssetSelector'
import './Chart.css'

interface ChartHeaderProps {
  selectedAsset: Asset
  isAssetSelectorOpen: boolean
  onToggleAssetSelector: () => void
  onSelectAsset: (asset: Asset) => void
}

function ChartHeader({ 
  selectedAsset, 
  isAssetSelectorOpen, 
  onToggleAssetSelector,
  onSelectAsset 
}: ChartHeaderProps) {
  
  const formatPrice = (price: number) => {
    return price.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  return (
    <div className="chart-header">
      <div className="chart-header-left">
        <button className="add-pair-btn" onClick={onToggleAssetSelector}>
          <Plus size={18} />
        </button>
        
        <div className="pair-selector" onClick={onToggleAssetSelector}>
          <div className="pair-icon btc">{selectedAsset.icon}</div>
          <div className="pair-info">
            <span className="pair-name">
              {selectedAsset.symbol}<span className="pair-quote">USD</span>
            </span>
            <span className={`pair-price ${selectedAsset.change >= 0 ? 'text-green' : 'text-red'}`}>
              {formatPrice(selectedAsset.price)} 
              <span> {selectedAsset.change >= 0 ? '↑' : '↓'}{Math.abs(selectedAsset.change)}%</span>
            </span>
          </div>
        </div>

        <AssetSelector
          isOpen={isAssetSelectorOpen}
          onClose={onToggleAssetSelector}
          onSelectAsset={onSelectAsset}
          selectedAsset={selectedAsset}
        />
      </div>
    </div>
  )
}

export default ChartHeader
