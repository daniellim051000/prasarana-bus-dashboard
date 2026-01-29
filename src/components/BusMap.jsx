import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './BusMap.css'

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Custom bus icon
const busIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32">
      <circle cx="12" cy="12" r="11" fill="#667eea" stroke="white" stroke-width="2"/>
      <text x="12" y="17" text-anchor="middle" fill="white" font-size="16" font-family="Arial">🚌</text>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16]
})

function BusMarkers({ buses }) {
  return buses.map(bus => (
    <Marker 
      key={bus.id} 
      position={[bus.latitude, bus.longitude]}
      icon={busIcon}
    >
      <Popup>
        <div className="bus-popup">
          <h3>🚌 {bus.vehicleId}</h3>
          <div className="bus-info">
            <p><strong>Route:</strong> {bus.routeId}</p>
            {bus.speed && <p><strong>Speed:</strong> {bus.speed} km/h</p>}
            <p><strong>Coordinates:</strong><br/>
              {bus.latitude.toFixed(5)}, {bus.longitude.toFixed(5)}
            </p>
          </div>
        </div>
      </Popup>
    </Marker>
  ))
}

function BusMap({ buses }) {
  const center = [3.1390, 101.6869] // Kuala Lumpur

  return (
    <div className="map-container">
      <MapContainer 
        center={center} 
        zoom={12} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <BusMarkers buses={buses} />
      </MapContainer>
      
      {buses.length > 0 && (
        <div className="map-info">
          <span className="bus-count">🚌 {buses.length} buses tracked</span>
        </div>
      )}
    </div>
  )
}

export default BusMap
