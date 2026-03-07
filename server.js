const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db'); 
const errorMiddleware = require('./middleware/errorMiddleware');

// 1. Import Routes
const authRoutes = require('./routes/authRoutes');
const catalogRoutes = require('./routes/catalogRoutes');
const orderRoutes = require('./routes/orderRoutes');
const showroomRoutes = require('./routes/showroomRoutes');
const adminRoutes = require('./routes/adminRoutes');
const contactRoutes = require('./routes/contactRoutes');
const consultationRoutes = require('./routes/consultationRoutes');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 2. GLOBAL MIDDLEWARES
// Updated CORS to allow local dev and your future production domain
app.use(cors({
    origin: [
       "https://tailor24.vercel.app/",
        "http://localhost:3000", 
        "http://localhost:5173",
         "http://localhost:5174",
         // Common Vite port
        /\.vercel\.app$/,        // Allows all vercel subdomains
        // "https://your-custom-domain.com" // Add your final domain here
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}));

app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ extended: true }));

// Static folder for uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 3. HEALTH CHECK ROUTE
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'Success',
        message: 'Tailor24 API is breathing!',
        timestamp: new Date().toISOString()
    });
});

// 4. API ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/showrooms', showroomRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/consultation', consultationRoutes);

// 5. 404 HANDLER
app.use((req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
});

// 6. GLOBAL ERROR MIDDLEWARE
app.use(errorMiddleware);

// 7. SERVER START & DB CONNECTION
// Optimized for Vercel Serverless Functions
const startServer = async () => {
    try {
        await connectDB();
        
        // Only run app.listen in local development
        if (process.env.NODE_ENV !== 'production') {
            app.listen(PORT, () => {
                console.log(`✨ Tailor24 Local Server running on port ${PORT}`);
                console.log(`🔗 Health Check: http://localhost:${PORT}/health`);
            });
        }
    } catch (err) {
        console.error("Failed to start server:", err);
    }
};

startServer();

// CRITICAL: Export app for Vercel
module.exports = app;