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
const contactRoutes = require('./routes/contactRoutes'); // <--- ADDED: Contact Routes
const consultationRoutes = require('./routes/consultationRoutes');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 2. GLOBAL MIDDLEWARES
app.use(cors());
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
app.use('/api/auth', authRoutes);       // Login/Register
app.use('/api/catalog', catalogRoutes); // Products & Fabrics
app.use('/api/orders', orderRoutes);    // Order Management
app.use('/api/showrooms', showroomRoutes); // Vidisha, Bhopal, Indore Locations
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes); // <--- ADDED: /api/contact/submit
app.use('/api/consultation', consultationRoutes);

// 5. 404 HANDLER
app.use((req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
});

// 6. GLOBAL ERROR MIDDLEWARE
app.use(errorMiddleware);

// 7. START SERVER & CONNECT DATABASE
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`✨ Tailor24 Server running on port ${PORT}`);
        console.log(`🔗 Health Check: http://localhost:${PORT}/health`);
    });
};

startServer();

module.exports = app;