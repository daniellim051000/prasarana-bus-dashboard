import './Sidebar.css'

function Sidebar({ buses, loading, error, onRefresh }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Active Buses</h2>
        <button onClick={onRefresh} className="refresh-btn" title="Refresh now">
          🔄
        </button>
      </div>

      {loading && (
        <div className="sidebar-status">
          <div className="loading-spinner"></div>
          <p>Loading bus data...</p>
        </div>
      )}

      {error && (
        <div className="sidebar-error">
          <p>❌ {error}</p>
          <button onClick={onRefresh} className="retry-btn">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && buses.length === 0 && (
        <div className="sidebar-status">
          <p>No buses currently tracked</p>
        </div>
      )}

      {!loading && !error && buses.length > 0 && (
        <div className="bus-list">
          {buses.map(bus => (
            <div key={bus.id} className="bus-card">
              <div className="bus-card-header">
                <span className="bus-icon">🚌</span>
                <span className="bus-vehicle-id">{bus.vehicleId}</span>
              </div>
              <div className="bus-card-details">
                <div className="detail-row">
                  <span className="label">Route:</span>
                  <span className="value">{bus.routeId}</span>
                </div>
                {bus.speed && (
                  <div className="detail-row">
                    <span className="label">Speed:</span>
                    <span className="value">{bus.speed} km/h</span>
                  </div>
                )}
                <div className="detail-row location">
                  <span className="label">Location:</span>
                  <span className="value coords">
                    {bus.latitude.toFixed(4)}, {bus.longitude.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  )
}

export default Sidebar
