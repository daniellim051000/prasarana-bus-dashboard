import { useState, useEffect } from 'react'
import BusMap from './components/BusMap'
import Sidebar from './components/Sidebar'
import { fetchBusData } from './services/busService'
import './App.css'

function App() {
  const [buses, setBuses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [category, setCategory] = useState('rapid-bus-kl')
  const [lastUpdate, setLastUpdate] = useState(null)

  const categories = [
    { value: 'rapid-bus-kl', label: 'RapidKL Buses' },
    { value: 'rapid-bus-penang', label: 'Rapid Penang' },
    { value: 'rapid-bus-kuantan', label: 'RapidKuantan' },
    { value: 'rapid-bus-mrtfeeder', label: 'MRT Feeder' }
  ]

  const loadBusData = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchBusData(category)
      setBuses(data)
      setLastUpdate(new Date())
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBusData()
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      loadBusData()
    }, 30000)

    return () => clearInterval(interval)
  }, [category])

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚌 Prasarana Bus Live Tracker</h1>
        <div className="header-controls">
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          {lastUpdate && (
            <span className="last-update">
              Updated: {lastUpdate.toLocaleTimeString()}
            </span>
          )}
        </div>
      </header>

      <div className="app-content">
        <Sidebar 
          buses={buses} 
          loading={loading} 
          error={error}
          onRefresh={loadBusData}
        />
        <BusMap buses={buses} />
      </div>
    </div>
  )
}

export default App
