const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 1. Ensure the upload directory exists
const uploadDir = 'uploads/profiles';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// 2. Define Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Files will be saved in backend/uploads/profiles
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Naming convention: userID-timestamp.extension
        // Example: 60a7c...-1715832000.jpg
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `user-${req.user.id}-${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

// 3. File Filter (Security)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Only .png, .jpg, .webp and .jpeg format allowed!'));
    }
};

// 4. Initialize Multer
const upload = multer({
    storage: storage,
    limits: { 
        fileSize: 2 * 1024 * 1024 // Limit: 2MB per profile picture
    },
    fileFilter: fileFilter
});

module.exports = upload;