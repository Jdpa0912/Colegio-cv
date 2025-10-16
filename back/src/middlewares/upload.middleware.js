const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, 'uploads/libros/'),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path.basename(file.originalname, ext)
      .replace(/\s+/g, '-')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .slice(0, 80);
    cb(null, `${Date.now()}-${base}${ext}`);
  }
});

// Solo PDF o XLSX; bloquea archivos con macros o legacy
const ALLOWED_EXTS = new Set(['.pdf', '.xlsx']);
const BLOCKED_EXTS = new Set(['.xlsm', '.xltm', '.xlsb', '.xla', '.xlam', '.xlw', '.xlm', '.xls']);

const fileFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (BLOCKED_EXTS.has(ext)) return cb(new Error('No se permiten Excel con macros.'), false);
  if (!ALLOWED_EXTS.has(ext)) return cb(new Error('Solo PDF o Excel (.xlsx)'), false);
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

module.exports = upload;
