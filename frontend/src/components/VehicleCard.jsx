import './VehicleCard.css'

function VehicleCard({ vehicle }) {
  const handleBookNow = () => {
    alert(`Booking ${vehicle.name}! \n\nDetails:\n- Capacity: ${vehicle.capacity} people\n- Price: $${vehicle.price}/hour\n\nThank you for choosing Uber Lite!`)
  }

  return (
    <div className="vehicle-card">
      <div className="vehicle-image">
        <img src={vehicle.image} alt={vehicle.name} />
      </div>
      <div className="vehicle-info">
        <h3 className="vehicle-name">{vehicle.name}</h3>
        <div className="vehicle-details">
          <span className="capacity">👥 {vehicle.capacity} people</span>
          <span className="price">${vehicle.price}/hr</span>
        </div>
        <button className="book-btn" onClick={handleBookNow}>
          Book Now
        </button>
      </div>
    </div>
  )
}

export default VehicleCard
