import VehicleCard from './VehicleCard'
import './VehicleGrid.css'

function VehicleGrid({ vehicles }) {
  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="no-vehicles">
        <p>No vehicles available at the moment</p>
      </div>
    )
  }

  return (
    <div className="vehicle-grid">
      {vehicles.map(vehicle => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  )
}

export default VehicleGrid
