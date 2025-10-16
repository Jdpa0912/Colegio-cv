const Materia = require('../models/materia.model');

exports.obtenerTodas = async (req, res) => {
  try {
    const materias = await Materia.obtenerTodas();
    res.json(materias);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener materias', error: error.message });
  }
};

exports.obtenerPorCurso = async (req, res) => {
  const { curso_id } = req.params;
  try {
    const materias = await Materia.obtenerPorCurso(curso_id);
    res.json(materias);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener materias por curso', error: error.message });
  }
};
