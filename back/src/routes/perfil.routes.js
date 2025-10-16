const express = require('express');
const router = express.Router();
const perfilCtrl = require('../controllers/perfil.controller');

// Obtener el perfil de un usuario
router.get('/:usuario_id', perfilCtrl.obtenerPerfil);

// Crear un nuevo perfil (cuando el estudiante no tiene aún)
router.post('/', perfilCtrl.crearPerfil);

// Actualizar un perfil existente
router.put('/:usuario_id', perfilCtrl.actualizarPerfil);

module.exports = router;