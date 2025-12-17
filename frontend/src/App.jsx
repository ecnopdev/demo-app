import { useState, useEffect } from 'react'
import './App.css'
import VehicleGrid from './components/VehicleGrid'

function App() {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchVehicles()
  }, [])

  const fetchVehicles = async () => {
    try {
      setLoading(true)
      const response = await fetch('http://localhost:5000/api/vehicles')
      const result = await response.json()
      
      if (result.success) {
        setVehicles(result.data)
      } else {
        setError('Failed to fetch vehicles')
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚤 Uber Lite - Book Your Ride</h1>
        <p>Choose from our available boats</p>
      </header>

      {loading && <div className="loading">Loading vehicles...</div>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && <VehicleGrid vehicles={vehicles} />}
    </div>
  )
}

export default App
