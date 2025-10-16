// src/controllers/notas.controller.js
const Notas = require('../models/notas.model');

exports.crear = async (req, res) => {
  try {
    const nueva = await Notas.crear(req.body);
    res.status(201).json(nueva);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al registrar nota', error: e.message });
  }
};

exports.listarPorEstudiante = async (req, res) => {
  try {
    const { usuario_id } = req.params;
    const notas = await Notas.listarPorEstudiante(usuario_id);
    res.json(notas);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al consultar notas', error: e.message });
  }
};

exports.listarPorAsignacion = async (req, res) => {
  try {
    const { asignacion_id } = req.params;
    const notas = await Notas.listarPorAsignacion(asignacion_id);
    res.json(notas);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al consultar notas', error: e.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { valor, porcentaje } = req.body;
    const actualizada = await Notas.actualizar(id, valor, porcentaje);
    res.json(actualizada);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al actualizar nota', error: e.message });
  }
};
