const express = require('express');
require('dotenv').config();
const connectDB = require('./src/config/db');
const cors = require('cors');

const authRoutes = require('./src/routes/auth.route');
const bookRoutes = require('./src/routes/book.route');
const rentalRoutes = require('./src/routes/rental.route');   // ⭐ NEW
const reviewRoutes = require('./src/routes/review.route');
const historyRoutes = require('./src/routes/history.route'); // ✅ NEW
const orderRoutes = require('./src/routes/order.route');
const sellerRoutes = require('./src/routes/seller.route');


const app = express();
const PORT = process.env.PORT || 5000;

// CORS
app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200,
  })
);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/book', bookRoutes);
app.use('/api/v1/book', require('./src/routes/book.route'));
app.use('/api/v1/rentals', rentalRoutes);   // ⭐ NEW
app.use('/api/v1/book', bookRoutes);
app.use('/api/v1/reviews', reviewRoutes); // ✅ NEW
app.use('/api/v1/book', bookRoutes);
app.use('/api/v1/history', historyRoutes);   // ✅ NEW
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/seller', sellerRoutes);



// Health check
app.get('/', (_req, res) => {
  res.json({ message: 'Server is running!' });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', message: 'Server is healthy' });
});

// Connect DB & start server
connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
