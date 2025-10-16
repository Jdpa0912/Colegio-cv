const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/observaciones.controller');

// Crear nueva observación
router.post('/', ctrl.crear);

// Listar todas las observaciones
router.get('/', ctrl.listar);

// De un estudiante específico
router.get('/:usuario_id', ctrl.listarPorRolDeOrigen);

router.delete('/:id', ctrl.eliminar);

module.exports = router;
