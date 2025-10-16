const express = require('express');
const router = express.Router();
const materiaCtrl = require('../controllers/materia.controller');

router.get('/', materiaCtrl.obtenerTodas); // /api/materias
router.get('/por-curso/:curso_id', materiaCtrl.obtenerPorCurso); // /api/materias/por-curso/:curso_id

module.exports = router;
