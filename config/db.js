/**
 * src/config/db.js
 * Database connection logic using Mongoose.
 */

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // In Mongoose 6+, options like useNewUrlParser and useUnifiedTopology 
        // are no longer supported because they are true by default.
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Database Connection Error: ${error.message}`);
        
        // Exit process with failure
        // 1 means the process exited with an error
        process.exit(1);
    }
};

// Monitor connection events for better debugging
mongoose.connection.on('disconnected', () => {
    console.log('⚠️ MongoDB Disconnected');
});

mongoose.connection.on('error', (err) => {
    console.error(`🔴 MongoDB Runtime Error: ${err}`);
});

module.exports = connectDB;