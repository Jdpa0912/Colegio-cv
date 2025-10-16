// src/controllers/planeacion.controller.js
const Planeacion = require('../models/planeacion.model');
const path = require('path');

exports.subir = async (req, res) => {
  try {
    const { usuario_id, curso, materia, grado, anio } = req.body;
    const archivo = req.file;

    if (!archivo) {
      return res.status(400).json({ mensaje: 'No se subió ningún archivo' });
    }

    const nueva = await Planeacion.crear({
      usuario_id,
      curso,
      materia,
      grado,
      anio,
      archivo_url: `/uploads/planeaciones/${archivo.filename}`
    });

    res.status(201).json(nueva);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al subir planeación', error: e.message });
  }
};

exports.listarPorUsuario = async (req, res) => {
  try {
    const { usuario_id } = req.params;
    const data = await Planeacion.listarPorUsuario(usuario_id);
    res.json(data);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al listar planeaciones', error: e.message });
  }
};

exports.listarTodas = async (req, res) => {
  try {
    const data = await Planeacion.listarTodas();
    res.json(data);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al listar planeaciones', error: e.message });
  }
};
