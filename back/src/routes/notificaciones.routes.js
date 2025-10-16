const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notificaciones.controller');

router.get('/:usuario_id', ctrl.obtenerPorUsuario);

router.delete('/:id', ctrl.eliminar);

module.exports = router;
