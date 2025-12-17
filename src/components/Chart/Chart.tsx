import { useState } from 'react'
import TradingViewWidget from './TradingViewWidget'
import AssetInfoBar from '../AssetInfoBar/AssetInfoBar'
import AssetTabs from '../AssetTabs/AssetTabs'
import AssetSelector from '../AssetSelector/AssetSelector'
import { assets, Asset } from '../../data/assets'
import './Chart.css'

// Маппинг символов на TradingView формат
const symbolMap: Record<string, string> = {
  'BTC': 'BINANCE:BTCUSDT',
  'ETH': 'BINANCE:ETHUSDT',
  'SOL': 'BINANCE:SOLUSDT',
  'DOGE': 'BINANCE:DOGEUSDT',
  'GOLD': 'TVC:GOLD',
  'ALGO': 'BINANCE:ALGOUSDT',
  'DASH': 'BINANCE:DASHUSDT',
}

function Chart() {
  const [selectedAsset, setSelectedAsset] = useState<Asset>(assets[0])
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState(false)

  const handleSelectAsset = (asset: Asset) => {
    setSelectedAsset(asset)
    setIsAssetSelectorOpen(false)
  }

  const getTradingViewSymbol = (asset: Asset) => {
    return symbolMap[asset.symbol] || `BINANCE:${asset.symbol}USDT`
  }

  return (
    <div className="chart-container">
      {/* Asset Info Bar */}
      <AssetInfoBar 
        selectedAsset={selectedAsset}
        onToggleAssetSelector={() => setIsAssetSelectorOpen(!isAssetSelectorOpen)}
      />
      
      {/* Asset Tabs */}
      <AssetTabs 
        selectedAsset={selectedAsset}
        onSelectAsset={handleSelectAsset}
      />

      {/* Asset Selector Dropdown */}
      <AssetSelector
        isOpen={isAssetSelectorOpen}
        onClose={() => setIsAssetSelectorOpen(false)}
        onSelectAsset={handleSelectAsset}
        selectedAsset={selectedAsset}
      />
      
      {/* Chart */}
      <div className="chart-wrapper">
        <TradingViewWidget 
          symbol={getTradingViewSymbol(selectedAsset)}
          interval="1"
        />
      </div>
    </div>
  )
}

export default Chart

