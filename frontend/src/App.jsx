import { useState, useEffect } from 'react'
import './App.css'
import CarGrid from './components/CarGrid'
import Header from './components/Header'

function App() {
    const [cars, setCars] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchCars()
    }, [])

    const fetchCars = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/cars')

            if (!response.ok) {
                throw new Error('Failed to fetch cars')
            }

            const data = await response.json()
            setCars(data.data)
            setError(null)
        } catch (err) {
            setError(err.message)
            console.error('Error fetching cars:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleBookCar = (car) => {
        alert(`🚗 Booking ${car.name}!\n\nType: ${car.type}\nCapacity: ${car.capacity} passengers\nPrice: $${car.pricePerKm}/km\nETA: ${car.eta}\n\nYour ride will arrive shortly!`)
    }

    return (
        <div className="app">
            <Header />

            <main className="main-content">
                <div className="container">
                    <div className="hero-section">
                        <h2>Choose Your Ride</h2>
                        <p>Select from our available vehicles and book instantly</p>
                    </div>

                    {loading && (
                        <div className="loading">
                            <div className="spinner"></div>
                            <p>Loading available cars...</p>
                        </div>
                    )}

                    {error && (
                        <div className="error">
                            <p>⚠️ {error}</p>
                            <button onClick={fetchCars} className="retry-btn">
                                Try Again
                            </button>
                        </div>
                    )}

                    {!loading && !error && (
                        <CarGrid cars={cars} onBookCar={handleBookCar} />
                    )}
                </div>
            </main>
        </div>
    )
}

export default App
