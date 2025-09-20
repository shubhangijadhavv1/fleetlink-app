
const dotenv = require('dotenv');
dotenv.config({ path: './.env' });


const express = require('express');
const cors = require('cors');
const vehicleRoutes = require('./routes/vehicleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
app.use(cors());
app.use(express.json());


app.get('/api', (req, res) => {
    res.send('FleetLink API is running...');
});


app.use('/api/vehicles', vehicleRoutes);
app.use('/api/bookings', bookingRoutes);

// Only start the server if this file is run directly
if (require.main === module) {
    const dotenv = require('dotenv');
    dotenv.config({ path: './.env' });
    const connectDB = require('./config/db');
    connectDB();
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
