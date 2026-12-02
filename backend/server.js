const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const adminRoutes = require('./routes/adminRoutes');
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
    res.send('EMS Backend is running!');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`EMS Backend running on port ${PORT}`);
});