const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/citaciones.controller');


router.post('/', ctrl.crear);


router.get('/estudiante/:estudiante_id', ctrl.listarPorEstudiante);


router.get('/psico/:psico_id', ctrl.listarPorPsico);


router.put('/:id', ctrl.actualizarEstado);

module.exports = router;
