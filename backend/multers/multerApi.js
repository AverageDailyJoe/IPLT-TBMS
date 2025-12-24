import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Pengaturan penyimpanan
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Folder tempat file disimpan
  },
  filename: (req, file, cb) => {
    // Menamai file agar unik: timestamp + nama asli
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 } // Batas 5MB
});

export default upload;