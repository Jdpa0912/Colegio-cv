const Usuario = require('../models/user.model');

exports.getPerfil = (req, res) => {
  res.json(req.user);
};

exports.obtenerPorRol = async (req, res) => {
  const { rol } = req.query;

  try {
    const usuarios = await Usuario.obtenerPorRol(rol);
    res.json(usuarios);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios por rol', error: e.message });
  }
};

exports.obtenerEstudiantesPorCurso = async (req, res) => {
  const { curso_id } = req.query;

  if (!curso_id) {
    return res.status(400).json({ mensaje: 'Falta el parámetro curso_id' });
  }

  try {
    const estudiantes = await Usuario.obtenerEstudiantesPorCurso(curso_id);
    res.json(estudiantes);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener estudiantes', error: error.message });
  }
};


exports.obtenerDocentes = async (req, res) => {
  try {
    const docentes = await Usuario.obtenerTodosLosDocentes();
    res.json(docentes);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener docentes', error: error.message });
  }
};

exports.obtenerDocentesPorMateria = async (req, res) => {
  try {
    const { materiaId } = req.params;
    const data = await Usuario.obtenerDocentesPorMateria(materiaId);
    res.json(data);
  } catch (error) {
    console.error('Error en obtenerDocentesPorMateria:', error.message);
    res.status(500).json({ mensaje: 'Error al obtener docentes por materia' });
  }
};

exports.obtenerDocentesConMaterias = async (_req, res) => {
  try {
    const data = await Usuario.obtenerDocentesConMaterias();
    res.json(data);
  } catch (error) {
    console.error('Error en obtenerDocentesConMaterias:', error);
    res.status(500).json({ mensaje: 'Error al obtener docentes con materias' });
  }
};

exports.asignarMateria = async (req, res) => {
  const { usuario_id, materia_id } = req.body;

  if (!usuario_id || !materia_id) {
    return res.status(400).json({ mensaje: 'Faltan datos necesarios' });
  }

  try {
    const resultado = await Usuario.asignarMateriaADocente({ usuario_id, materia_id });
    res.status(201).json(resultado);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al asignar materia al docente', error: e.message });
  }
};
