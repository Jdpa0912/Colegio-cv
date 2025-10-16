const MateriaCurso = require('../models/materia_curso.model');

exports.obtenerMateriasPorCurso = async (req, res) => {
  const curso = req.params.curso;
  try {
    const materias = await MateriaCurso.obtenerPorCurso(curso);
    res.json(materias);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};