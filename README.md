# Uber Lite - Boat Booking MVP

A simple boat booking application built with Node.js (Express) backend and React (Vite) frontend.

## Features

- 🚤 Browse available boats in a responsive grid layout
- 💰 View pricing and capacity information
- 📱 Book boats with a simple "Book Now" button
- 🎨 Modern, clean UI design

## Tech Stack

### Backend
- Node.js
- Express.js
- CORS middleware

### Frontend
- React 18
- Vite
- CSS3

## Project Structure

```
demo-app/
├── backend/          # Express API server
│   ├── server.js     # Main server file with API endpoints
│   └── package.json
├── frontend/         # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── VehicleCard.jsx
│   │   │   ├── VehicleCard.css
│   │   │   ├── VehicleGrid.jsx
│   │   │   └── VehicleGrid.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── package.json      # Root package.json with convenience scripts
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd demo-app
```

2. Install dependencies for both backend and frontend:
```bash
npm run install:all
```

Or install manually:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

#### Option 1: Run both servers (requires two terminals)

Terminal 1 - Start the backend server:
```bash
cd backend
npm start
```
The backend will run on http://localhost:5000

Terminal 2 - Start the frontend development server:
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:5173

#### Option 2: Run from root (requires concurrent package or manual process management)

```bash
# From the root directory, you can start both servers in separate terminals
npm run start:backend
npm run start:frontend
```

### Usage

1. Open your browser and navigate to http://localhost:5173
2. Browse the available boats displayed in a grid
3. Click "Book Now" on any boat to see booking details in an alert

## API Endpoints

### GET /api/vehicles
Returns a list of available boats/vehicles.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Speedboat Deluxe",
      "type": "boat",
      "capacity": 4,
      "price": 150,
      "image": "..."
    }
  ]
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## Development

- Backend runs on port 5000
- Frontend runs on port 5173 (Vite default)
- CORS is enabled to allow frontend-backend communication

## Future Enhancements

- User authentication
- Real booking system with database
- Payment integration
- Booking history
- Real-time availability updates
- Search and filter functionality

## License

ISC
