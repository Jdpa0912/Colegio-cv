const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/asignacion.controller');

router.post('/', ctrl.crearAsignacion);
router.get('/:docente_id', ctrl.obtenerAsignacionesDocente);
router.get('/', ctrl.obtenerTodas);
router.get('/por-curso/:curso_id', ctrl.obtenerPorCurso);
router.delete ('/:id', ctrl.eliminarAsignacion);

module.exports = router;
