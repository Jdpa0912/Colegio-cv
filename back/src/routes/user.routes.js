const express = require('express');
const auth = require('../middlewares/auth.middleware');
const userController = require('../controllers/user.controller');

const router = express.Router();

// Perfil autenticado
router.get('/me', auth, userController.getPerfil);

// Usuarios por rol
router.get('/', userController.obtenerPorRol);

// Estudiantes por curso y año
router.get('/estudiantes', userController.obtenerEstudiantesPorCurso);

// Obtener docentes
router.get('/docentes/por-materia/:materiaId', userController.obtenerDocentesPorMateria);

router.get('/docentes', userController.obtenerDocentes);

router.get('/docentes/materias', userController.obtenerDocentesConMaterias);

router.post('/docentes/asignar-materia', userController.asignarMateria);

module.exports = router;
