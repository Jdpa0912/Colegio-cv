const express = require('express');
const router = express.Router();
const materiaCursoController = require('../controllers/materia_curso.controller');

router.get('/por-curso/:curso', materiaCursoController.obtenerMateriasPorCurso);

module.exports = router;