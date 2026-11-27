const express = require('express');
const connectDB = require('./config/db');
const app = express();
app.use(express.json());
app.use('/products', require('./routes/products'));
connectDB().then(() => console.log('MongoDB connected')).catch(error => console.error('MongoDB connection error:', error.message));
app.listen(3000, () => console.log('Server running on http://localhost:3000'));