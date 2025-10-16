const Citaciones = require('../models/citaciones.model');

exports.crear = async (req, res) => {
  try {
    const nueva = await Citaciones.crear(req.body);
    res.status(201).json(nueva);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al crear citación', error: e.message });
  }
};

exports.listarPorEstudiante = async (req, res) => {
  try {
    const data = await Citaciones.listarPorEstudiante(req.params.estudiante_id);
    res.json(data);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al listar citaciones del estudiante', error: e.message });
  }
};

exports.listarPorPsico = async (req, res) => {
  try {
    const data = await Citaciones.listarPorPsico(req.params.psico_id);
    res.json(data);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al listar citaciones del psico', error: e.message });
  }
};

exports.actualizarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    const actualizada = await Citaciones.actualizarEstado(id, estado);
    res.json(actualizada);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al actualizar estado de la citación', error: e.message });
  }
};
