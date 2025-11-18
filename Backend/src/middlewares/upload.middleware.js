// Backend/src/middlewares/upload.middleware.js
const multer = require('multer');

const storage = multer.memoryStorage();

const filefilter = (req, file, cb) => {
    if(!file.mimetype.startsWith('image/')){
        return cb(new Error('Only image files are allowed!'), false);
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if(!allowedTypes.includes(file.mimetype)){
        return cb(new Error('Unsupported image format!'), false);
    }

    cb(null, true);
};

const upload = multer({
    storage: storage,
    limits: { 
        fileSize: 5 * 1024 * 1024,
        files: 5
    }, // 5MB limit
    fileFilter: filefilter
});

const handleMulterError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'File size is too large. Max limit is 5MB.' });
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({ message: 'Too many files uploaded. Max limit is 5 files.' });
        }
        return res.status(400).json({ message: err.message });
    }
    next(err);
};

module.exports = {
    upload,
    handleMulterError,
}
