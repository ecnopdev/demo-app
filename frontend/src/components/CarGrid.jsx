import CarCard from './CarCard'
import './CarGrid.css'

function CarGrid({ cars, onBookCar }) {
    if (!cars || cars.length === 0) {
        return (
            <div className="no-cars">
                <p>No cars available at the moment.</p>
            </div>
        )
    }

    return (
        <div className="car-grid">
            {cars.map((car) => (
                <CarCard key={car.id} car={car} onBook={onBookCar} />
            ))}
        </div>
    )
}

export default CarGrid
