import GtfsRealtimeBindings from 'gtfs-realtime-bindings'

const API_BASE = 'https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana'

export async function fetchBusData(category) {
  try {
    const response = await fetch(`${API_BASE}?category=${category}`, {
      redirect: 'follow'
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch bus data: ${response.statusText}`)
    }

    const buffer = await response.arrayBuffer()
    const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
      new Uint8Array(buffer)
    )

    // Parse the feed into bus objects
    const buses = feed.entity
      .filter(entity => entity.vehicle && entity.vehicle.position)
      .map(entity => {
        const vehicle = entity.vehicle
        const position = vehicle.position
        
        return {
          id: entity.id,
          vehicleId: vehicle.vehicle?.id || 'Unknown',
          routeId: vehicle.trip?.routeId || 'N/A',
          tripId: vehicle.trip?.tripId || 'N/A',
          latitude: position.latitude,
          longitude: position.longitude,
          speed: position.speed ? (position.speed * 3.6).toFixed(1) : null, // Convert m/s to km/h
          bearing: position.bearing || null,
          timestamp: vehicle.timestamp || null
        }
      })

    console.log(`Fetched ${buses.length} buses for ${category}`)
    return buses
  } catch (error) {
    console.error('Error fetching bus data:', error)
    throw error
  }
}
