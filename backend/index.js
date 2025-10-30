import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import redisClient from './redis/config.js';

import authRoutes from './routes/auth.route.js';
import urlRoutes from './routes/url.route.js';

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'] 
}));
app.use(cookieParser());
app.use(express.json());

// Health Check Route
app.get('/', (req, res) => {
    res.send('Server is healthy and running');
});

redisClient.connect()
    .then(() => console.log('Connected to Redis'))
    .catch((err) => console.log('Redis Connection Error', err));


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/url', urlRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});