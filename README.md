# 🚗 Uber Lite - MVP

A functional MVP application where users can view and book available cars. Built as a monorepo with Node.js/Express backend and React/Vite frontend.

## 📋 Features

- **Backend API**: Express.js REST API to fetch available cars
- **Frontend Grid Display**: React components displaying cars in a responsive grid layout
- **Book Now Functionality**: Simple booking button that triggers an alert with ride details
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Sample Data**: 6 different car types with details (UberX, Comfort, UberXL, Black, Green, Premier)

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- CORS middleware

### Frontend
- React 18
- Vite
- CSS3

## 📁 Project Structure

```
demo-app/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── components/
│           ├── Header.jsx
│           ├── Header.css
│           ├── CarGrid.jsx
│           ├── CarGrid.css
│           ├── CarCard.jsx
│           └── CarCard.css
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm

### Installation

1. **Clone the repository**
   ```bash
   cd /Users/jponce/Documents/ecnopdev/limitless-showcase/demo-app
   ```

2. **Install all dependencies** (root, backend, and frontend)
   ```bash
   npm run install:all
   ```

   Or install manually:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   cd backend
   cp .env.example .env
   ```
   Default PORT is 5000

### Running the Application

#### Option 1: Run both servers concurrently (Recommended)
```bash
npm run dev
```

This will start:
- Backend API on `http://localhost:5000`
- Frontend dev server on `http://localhost:3000`

#### Option 2: Run servers separately

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

### Access the Application

Open your browser and navigate to: **http://localhost:3000**

## 📡 API Endpoints

### Get All Cars
```
GET /api/cars
```

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": 1,
      "name": "UberX",
      "type": "Economy",
      "capacity": 4,
      "pricePerKm": 1.5,
      "image": "...",
      "description": "Affordable, everyday rides",
      "eta": "3 min"
    }
    // ... more cars
  ]
}
```

### Get Single Car
```
GET /api/cars/:id
```

### Health Check
```
GET /api/health
```

## 🎨 Features Breakdown

### Backend (`backend/server.js`)
- Express server with CORS enabled
- RESTful API endpoints
- Sample car data with 6 different vehicle types
- Error handling middleware
- Health check endpoint

### Frontend Components

#### `App.jsx`
- Main application component
- Fetches car data from API
- Handles loading and error states
- Manages booking functionality

#### `Header.jsx`
- Top navigation bar with logo
- Navigation links (Ride, Drive, Help)

#### `CarGrid.jsx`
- Displays cars in a responsive grid layout
- Handles empty state

#### `CarCard.jsx`
- Individual car card component
- Shows car image, details, and booking button
- Displays: name, type, capacity, price, ETA
- Interactive hover effects

## 🎯 Usage

1. Open the application in your browser
2. Browse through available cars in the grid
3. Click "Book Now" on any car
4. An alert will show the booking confirmation with ride details

## 🔧 Development Scripts

```bash
# Install all dependencies
npm run install:all

# Run both servers concurrently
npm run dev

# Run backend only
npm run dev:backend

# Run frontend only
npm run dev:frontend

# Build frontend for production
npm run build:frontend

# Start backend in production
npm start:backend
```

## 🌐 Production Build

### Build Frontend
```bash
npm run build:frontend
```

The build output will be in `frontend/dist/`

### Deploy
You can serve the built frontend and backend separately or together using Express static middleware.

## 📝 Notes

- The backend runs on port 5000 by default
- The frontend dev server runs on port 3000
- API calls from frontend are proxied to backend via Vite config
- All car images use placeholder images from via.placeholder.com
- The booking functionality currently shows an alert (MVP feature)

## 🚀 Future Enhancements

- User authentication
- Real-time car tracking
- Payment integration
- Ride history
- Driver ratings
- Map integration
- Database integration
- Real booking system

## 📄 License

MIT

---

**Built with ❤️ using Node.js, Express, React, and Vite**
