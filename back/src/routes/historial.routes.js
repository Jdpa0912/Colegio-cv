const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/historial.controller');

router.get('/', ctrl.listar);

module.exports = router;
