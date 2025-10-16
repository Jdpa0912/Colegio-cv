// src/routes/planeacion.routes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const ctrl = require('../controllers/planeacion.controller');

// Configuración de Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/planeaciones/');
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Subir planeación
router.post('/', upload.single('archivo'), ctrl.subir);

// Listar planeaciones de un usuario
router.get('/usuario/:usuario_id', ctrl.listarPorUsuario);

// Listar todas
router.get('/', ctrl.listarTodas);

module.exports = router;
