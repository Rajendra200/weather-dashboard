# Modern Weather Dashboard ⛅️

A beautiful, production-ready weather application built with Next.js 14, TypeScript, and Tailwind CSS. It fetches real-time data from OpenWeatherMap and provides a seamless user experience with glassmorphism UI, search history, and light/dark themes.

## 🚀 Features
- **Real-time Weather Data**: Current temperature, feels like, humidity, wind speed, and dynamic icons.
- **Search History**: Automatically saves recent successful searches locally (limits to 10 latest).
- **Interactive UI**: Glassmorphism aesthetic with gradient backgrounds.
- **Robust Error Handling**: Handles network failures, invalid cities, and empty inputs gracefully.
- **Dark Mode**: System-aware with manual override toggle.
- **Unit Switching**: Seamlessly switch between Metric (°C, m/s) and Imperial (°F, mph).
- **Responsive**: Fully optimized for mobile, tablet, and desktop viewing.

## 🛠️ Tech Stack
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API**: [OpenWeatherMap API](https://openweathermap.org/api)

## 💻 macOS Setup Instructions

Follow these instructions to get the project running natively on your macOS environment.

### Prerequisites
1. Ensure you have **Node.js** installed (v18.17+ recommended). You can verify by opening your Terminal and running:
   ```bash
   node -v
   npm -v