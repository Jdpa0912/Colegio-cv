const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notas.controller');

// Registrar una nueva nota
router.post('/', ctrl.crear);

// Ver notas de un estudiante
router.get('/estudiante/:usuario_id', ctrl.listarPorEstudiante);

// Ver notas de una asignación (por docente)
router.get('/asignacion/:asignacion_id', ctrl.listarPorAsignacion);

// Actualizar nota
router.put('/:id', ctrl.actualizar);

module.exports = router;
