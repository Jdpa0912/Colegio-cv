const Curso = require('../models/curso.model');

exports.obtenerCursosPorGrado = async (req, res) => {
  const gradoId = req.query.grado_id;  // ← CAMBIAR AQUÍ
  try {
    const cursos = await Curso.obtenerPorGrado(gradoId);
    res.json(cursos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

