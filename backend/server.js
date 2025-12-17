const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample boat/car data
const vehicles = [
  {
    id: 1,
    name: 'Speedboat Deluxe',
    type: 'boat',
    capacity: 4,
    price: 150,
    image: 'https://images.unsplash.com/photo-1560870513-de8260308f1c?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Luxury Yacht',
    type: 'boat',
    capacity: 12,
    price: 500,
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Fishing Boat',
    type: 'boat',
    capacity: 6,
    price: 100,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Jet Ski',
    type: 'boat',
    capacity: 2,
    price: 75,
    image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Catamaran',
    type: 'boat',
    capacity: 10,
    price: 350,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Sailboat',
    type: 'boat',
    capacity: 8,
    price: 200,
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=300&fit=crop'
  }
];

// API endpoint to fetch available vehicles
app.get('/api/vehicles', (req, res) => {
  res.json({
    success: true,
    data: vehicles
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
