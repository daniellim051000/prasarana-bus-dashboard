# 🚌 Prasarana Bus Live Tracker

Real-time dashboard displaying live locations of Prasarana buses across Malaysia using official government GTFS Realtime API.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-8-purple)

## ✨ Features

- **Live Bus Tracking**: Real-time bus positions updated every 30 seconds
- **Interactive Map**: Leaflet-powered map with bus markers
- **Multiple Categories**: Switch between RapidKL, Rapid Penang, RapidKuantan, and MRT feeder buses
- **Detailed Info**: View vehicle ID, route, speed, and coordinates
- **Clean UI**: Modern sidebar with bus list and main map view
- **Auto-refresh**: Automatic data updates without page reload

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## 🌐 Deployment

Ready to deploy? Check out [DEPLOYMENT.md](./DEPLOYMENT.md) for quick deploy guides to:
- Vercel (one-click deploy)
- Netlify (one-click deploy)
- GitHub Pages (automated via Actions)
- Railway, Render, Cloudflare Pages

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/daniellim051000/prasarana-bus-dashboard)

## 🔧 Technical Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **React Leaflet** - Interactive maps
- **GTFS Realtime Bindings** - Protobuf decoder
- **Axios** - HTTP client

## 📡 API Source

Data is sourced from Malaysia's official Open API:
- **Endpoint**: `https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana`
- **Format**: GTFS Realtime (Protocol Buffers)
- **Update Frequency**: Every 30 seconds
- **Documentation**: https://developer.data.gov.my/realtime-api/gtfs-realtime

### Available Categories

| Category | Description |
|----------|-------------|
| `rapid-bus-kl` | RapidKL buses in Kuala Lumpur |
| `rapid-bus-penang` | Rapid Penang buses |
| `rapid-bus-kuantan` | RapidKuantan buses |
| `rapid-bus-mrtfeeder` | MRT feeder buses |

## 📁 Project Structure

```
prasarana-bus-dashboard/
├── src/
│   ├── components/
│   │   ├── BusMap.jsx          # Map component
│   │   ├── BusMap.css
│   │   ├── Sidebar.jsx         # Bus list sidebar
│   │   └── Sidebar.css
│   ├── services/
│   │   └── busService.js       # API & data fetching
│   ├── App.jsx                 # Main app component
│   ├── App.css
│   └── main.jsx
├── PROJECT.md                  # Project documentation
└── README.md
```

## 🎨 UI Components

### BusMap
- Displays interactive Leaflet map centered on Kuala Lumpur
- Custom bus icons with popups showing detailed info
- Real-time marker updates

### Sidebar
- Lists all active buses
- Shows vehicle ID, route, speed, and location
- Refresh button for manual updates
- Loading and error states

## 🛠️ Development Notes

- Bus positions are extracted from GTFS Realtime protobuf format
- Map markers update dynamically without re-centering
- Speed is converted from m/s to km/h for display
- Coordinates displayed with 4-5 decimal precision

## 📝 Known Issues

Some categories may have validation errors (E003, E004) due to legacy operational systems, as noted in the official API documentation. These don't affect basic vehicle position tracking.

## 🤝 Contributing

Feel free to fork and submit PRs for improvements!

## 📄 License

MIT

## 🙏 Credits

- Data provided by [Malaysia Open Data](https://data.gov.my)
- Built with ❤️ using React, Vite, and Leaflet
