const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/asistencias.controller');

router.post('/estudiante', ctrl.crearAsistencia);
router.get('/curso/:curso_id', ctrl.obtenerPorCurso);
router.get('/estudiante/:estudiante_id', ctrl.obtenerPorEstudiante);
router.get('/fecha/:fecha', ctrl.obtenerPorFecha);
router.get('/filtros', ctrl.obtenerPorFiltros);


module.exports = router;
