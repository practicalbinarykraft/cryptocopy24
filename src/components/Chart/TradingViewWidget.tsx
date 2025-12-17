import { useEffect, useRef, memo } from 'react'
import { useTheme } from '../../context/ThemeContext'

interface TradingViewWidgetProps {
  symbol?: string
  interval?: string
}

// Цвета для разных тем (OKX style)
const themeColors = {
  dark: {
    backgroundColor: 'rgba(11, 11, 14, 1)',
    gridColor: 'rgba(26, 26, 29, 1)',
  },
  light: {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    gridColor: 'rgba(240, 240, 240, 1)',
  }
}

function TradingViewWidget({ 
  symbol = 'BINANCE:BTCUSDT',
  interval = '1'
}: TradingViewWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    if (!containerRef.current) return

    // Очищаем контейнер
    containerRef.current.innerHTML = ''

    const colors = themeColors[theme]

    // Создаём скрипт TradingView
    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: symbol,
      interval: interval,
      timezone: 'Etc/UTC',
      theme: theme,
      style: '1', // Свечи
      locale: 'ru',
      enable_publishing: false,
      allow_symbol_change: true,
      calendar: false,
      support_host: 'https://www.tradingview.com',
      // Toolbar
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: true,
      // Стили под текущую тему (OKX style)
      backgroundColor: colors.backgroundColor,
      gridColor: colors.gridColor,
      // Дополнительные настройки
      withdateranges: true,
      hide_side_toolbar: false,
      details: true,
      hotlist: false,
      show_popup_button: true,
      popup_width: '1000',
      popup_height: '650',
      // Исследования (индикаторы)
      studies: [
        'Volume@tv-basicstudies'
      ],
    })

    containerRef.current.appendChild(script)

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [symbol, theme, interval])

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget" style={{ height: '100%', width: '100%' }} />
    </div>
  )
}

export default memo(TradingViewWidget)

