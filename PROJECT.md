# Prasarana Bus Dashboard

Real-time dashboard showing live locations of Prasarana buses in Malaysia.

## API Used
- **Data Gov MY GTFS Realtime API**: https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana
- Categories available:
  - `rapid-bus-kl` - RapidKL buses in Kuala Lumpur
  - `rapid-bus-mrtfeeder` - MRT feeder buses
  - `rapid-bus-kuantan` - RapidKuantan buses
  - `rapid-bus-penang` - Rapid Penang buses

## Technical Stack
- **React** with Vite
- **Leaflet** for map display
- **gtfs-realtime-bindings** for parsing protobuf data
- **Axios** for API calls

## Features
- Live bus location tracking (updates every 30 seconds)
- Interactive map with bus markers
- Filter by bus category
- Display bus info (route, vehicle ID)

## Setup
```bash
npm install
npm run dev
```

## API Notes
- Data updates every 30 seconds
- Returns protobuf format (.proto)
- No API key required (public data)
