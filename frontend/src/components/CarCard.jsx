import './CarCard.css'

function CarCard({ car, onBook }) {
    return (
        <div className="car-card">
            <div className="car-image-container">
                <img src={car.image} alt={car.name} className="car-image" />
                <span className="car-eta">{car.eta}</span>
            </div>

            <div className="car-content">
                <div className="car-header">
                    <h3 className="car-name">{car.name}</h3>
                    <span className="car-type">{car.type}</span>
                </div>

                <p className="car-description">{car.description}</p>

                <div className="car-details">
                    <div className="car-detail">
                        <span className="detail-label">Capacity:</span>
                        <span className="detail-value">👥 {car.capacity}</span>
                    </div>
                    <div className="car-detail">
                        <span className="detail-label">Price:</span>
                        <span className="detail-value">${car.pricePerKm}/km</span>
                    </div>
                </div>

                <button
                    className="book-btn"
                    onClick={() => onBook(car)}
                >
                    Book Now
                </button>
            </div>
        </div>
    )
}

export default CarCard
