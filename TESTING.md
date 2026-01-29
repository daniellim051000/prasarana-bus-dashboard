# Testing the Dashboard

## Quick Test

The development server is already running at: **http://localhost:5173**

## What to Look For

### 1. Map Display
- Map should load centered on Kuala Lumpur
- OpenStreetMap tiles should be visible

### 2. Bus Markers
- Blue bus icons 🚌 should appear on the map
- Click any bus marker to see a popup with:
  - Vehicle ID
  - Route number
  - Speed (if available)
  - Coordinates

### 3. Sidebar
- Left sidebar shows list of all tracked buses
- Each bus card displays:
  - Vehicle ID
  - Route
  - Speed (km/h)
  - GPS coordinates

### 4. Controls
- **Category dropdown** (top right): Switch between:
  - RapidKL Buses
  - Rapid Penang
  - RapidKuantan
  - MRT Feeder
- **Refresh button** (sidebar): Manual refresh
- **Auto-refresh**: Data updates every 30 seconds

### 5. Check Browser Console
Open DevTools (F12) and look for:
- `Fetched X buses for rapid-bus-kl` messages
- No red errors (warnings are OK)

## Expected Behavior

- **Initial load**: May take 2-3 seconds to fetch and decode protobuf data
- **Bus count**: Varies by time of day (more during peak hours)
- **Empty results**: Some categories may have no active buses at certain times
- **Speed data**: Not all buses report speed

## Troubleshooting

### No buses showing?
1. Check browser console for errors
2. Try switching categories (some may be empty)
3. Click refresh button
4. Peak hours (7-9 AM, 5-7 PM) have more buses

### Map not loading?
- Check internet connection (needs OpenStreetMap tiles)
- Check console for Leaflet errors

### API errors?
- The API may have rate limits or occasional downtime
- Try refreshing after a minute

## Test Different Categories

1. Select "RapidKL Buses" - Most active in KL
2. Select "Rapid Penang" - Active in Penang area
3. Watch the map re-center and markers update

## Performance

- Should handle 100+ buses smoothly
- Auto-refresh shouldn't cause lag
- Map interactions (pan, zoom) should be smooth

Enjoy tracking Malaysia's buses in real-time! 🚌
