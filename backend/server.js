const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.disable('x-powered-by'); // Security: Hide Express server information
app.use(cors());
app.use(express.json());

// Sample car data
const availableCars = [
    {
        id: 1,
        name: 'UberX',
        type: 'Economy',
        capacity: 4,
        pricePerKm: 1.5,
        image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=300&h=200&fit=crop',
        description: 'Affordable, everyday rides',
        eta: '3 min'
    },
    {
        id: 2,
        name: 'Comfort',
        type: 'Premium',
        capacity: 4,
        pricePerKm: 2.0,
        image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=300&h=200&fit=crop',
        description: 'Newer cars with extra legroom',
        eta: '5 min'
    },
    {
        id: 3,
        name: 'UberXL',
        type: 'SUV',
        capacity: 6,
        pricePerKm: 2.5,
        image: 'https://images.unsplash.com/photo-1622895289915-c5b87d40b247?w=300&h=200&fit=crop',
        description: 'Affordable rides for groups up to 6',
        eta: '4 min'
    },
    {
        id: 4,
        name: 'Black',
        type: 'Luxury',
        capacity: 4,
        pricePerKm: 3.5,
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&h=200&fit=crop',
        description: 'High-end cars with professional drivers',
        eta: '8 min'
    },
    {
        id: 5,
        name: 'Green',
        type: 'Electric',
        capacity: 4,
        pricePerKm: 1.8,
        image: 'https://images.unsplash.com/photo-1594882894991-141c080368e5?w=300&h=200&fit=crop',
        description: 'Eco-friendly electric vehicles',
        eta: '6 min'
    },
    {
        id: 6,
        name: 'Premier',
        type: 'Premium',
        capacity: 4,
        pricePerKm: 3.0,
        image: 'https://images.unsplash.com/photo-1592072651350-e50909f44900?w=300&h=200&fit=crop',
        description: 'Premium sedans with top-rated drivers',
        eta: '7 min'
    }
];

// Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.get('/api/cars', (req, res) => {
    res.json({
        success: true,
        count: availableCars.length,
        data: availableCars
    });
});

app.get('/api/cars/:id', (req, res) => {
    const car = availableCars.find(c => c.id === parseInt(req.params.id));

    if (!car) {
        return res.status(404).json({
            success: false,
            message: 'Car not found'
        });
    }

    res.json({
        success: true,
        data: car
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚗 Uber Lite Backend running on http://localhost:${PORT}`);
    console.log(`📡 API endpoint: http://localhost:${PORT}/api/cars`);
});
