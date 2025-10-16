// src/controllers/perfil.controller.js
const Perfil = require('../models/perfil.model');

exports.obtenerPerfil = async (req, res) => {
  try {
    const perfil = await Perfil.obtenerPorUsuario(req.params.usuario_id);
    if (!perfil) return res.status(200).json(null);
    res.json(perfil);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al obtener perfil', error: e.message });
  }
};

exports.crearPerfil = async (req, res) => {
  try {
    const nuevo = await Perfil.crear(req.body);
    res.status(201).json(nuevo);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al crear perfil', error: e.message });
  }
};

exports.actualizarPerfil = async (req, res) => {
  try {
    const actualizado = await Perfil.actualizar(req.params.usuario_id, req.body);
    res.json(actualizado);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al actualizar perfil', error: e.message });
  }
};
