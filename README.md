# CopyTrade - Криптовалютный торговый терминал

Фронтенд-копия торгового терминала для криптовалют.

## 🚀 Запуск проекта

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build
```

## 🏗 Структура проекта

```
src/
├── components/
│   ├── Header/         # Верхняя навигация
│   ├── Sidebar/        # Боковая панель инструментов
│   ├── Chart/          # График TradingView
│   ├── OrderBook/      # Стакан заявок
│   ├── TradePanel/     # Панель торговли
│   └── BottomPanel/    # Позиции/ордера/история
├── styles/
│   ├── global.css      # Глобальные стили и переменные
│   └── layout.css      # Лейаут приложения
├── utils/
│   └── mockData.ts     # Моковые данные для графика
├── App.tsx
└── main.tsx
```

## 📱 Адаптивность

- **Desktop:** Полный функционал с sidebar
- **Tablet (< 992px):** Скрытый sidebar, вертикальный лейаут
- **Mobile (< 768px):** Оптимизированный интерфейс

## 🛠 Технологии

- React 18 + TypeScript
- Vite
- Lightweight Charts (TradingView)
- Lucide React (иконки)
- CSS Custom Properties

