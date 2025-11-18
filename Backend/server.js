const express = require('express');
require('dotenv').config();
const connectDB = require('./src/config/db');

const app = express();
const PORT = process.env.PORT || 5000;
const cors = require("cors");
const authRoutes = require('./src/routes/auth.route');
const bookRoutes = require('./src/routes/book.route');


app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    //alow same site cookie
    optionsSuccessStatus: 200,
    
  })
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//put, patch, post, get, delete,

// Use Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/book', bookRoutes);
//app.use('/api/v1/users', require('./src/routes/user.route'));




// Connect to Database
connectDB();

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is healthy' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});