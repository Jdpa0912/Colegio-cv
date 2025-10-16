const express = require('express');
const router = express.Router();

router.post(
  '/upload-libro',
  uploadLibros.single('libro'),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ mensaje: 'Debes adjuntar un archivo PDF' });
    }
    const filePath = `/uploads/libros/${req.file.filename}`;
    res.json({ mensaje: 'Libro subido con éxito', filePath });
  }
);

module.exports = router;
