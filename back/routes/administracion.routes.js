const express = require('express');
const router = express.Router();

const uploadDocs = require('../src/middlewares/upload.middleware');
const ctrl = require('../src/controllers/libros.controller');

// Subida (campo: archivo)
router.post('/libros/upload', uploadDocs.single('archivo'), ctrl.subirArchivo);

// Listado
router.get('/libros', ctrl.listarArchivos);

module.exports = router;
