const multer = require('multer');
const path = require('path');
const fs = require('fs/promises');

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const upload = multer({
    dest: 'uploads/',
    limits: {
        fileSize: MAX_FILE_SIZE
    }
});

async function handleUpload(req, res) {
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                error: 'No file uploaded'
            });
        }

        const safeFilename = path.basename(
            req.body.filename || file.originalname
        );

        const allowedExtensions = ['.jpg', '.png', '.txt', '.zip'];

        const ext = path.extname(safeFilename);

        if (!allowedExtensions.includes(ext)) {
            return res.status(400).json({
                error: 'Invalid file type'
            });
        }

        const newPath = path.join('uploads', safeFilename);

        await fs.rename(file.path, newPath);

        const fileUrl =
            `${process.env.BASE_URL || 'http://localhost:3000'}/uploads/${safeFilename}`;

        return res.json({
            url: fileUrl,
            size: file.size
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: 'Upload failed'
        });
    }
}

function getFile(req, res) {
    const filename = path.basename(req.params.filename);

    const filepath = path.join(__dirname, 'uploads', filename);

    return res.sendFile(filepath);
}

module.exports = {
    upload,
    handleUpload,
    getFile
};