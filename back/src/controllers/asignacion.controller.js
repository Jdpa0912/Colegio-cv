const Asignacion = require('../models/asignacion.model');
const pool = require('../../config/db');

exports.crearAsignacion = async (req, res) => {
  console.log('REQ BODY', req.body);

  try {
    const { docente_id, curso_id, materia_id, grado_id, salon } = req.body;

    // Validar rol del usuario
    const { rows } = await pool.query('SELECT rol FROM usuarios WHERE id = $1', [docente_id]);
    if (!rows.length || rows[0].rol.toLowerCase() !== 'docente') {
      return res.status(400).json({ mensaje: 'El usuario no es docente' });
    }

    const nueva = await Asignacion.crear({ docente_id, curso: curso_id, materia: materia_id, grado: grado_id, salon });
    res.status(201).json(nueva);
  } catch (error) {
      console.error('ERROR EN crearAsignacion:', error); // <--- Agrega esto
    res.status(500).json({ mensaje: 'Error al crear asignación', error: error.message });
  }
};

exports.eliminarAsignacion = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await Asignacion.eliminarPorId(id);

    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Asignación no encontrada' });
    }

    res.status(200).json({ mensaje: 'Asignación eliminada exitosamente', eliminado });
  } catch (error) {
    console.error('ERROR EN eliminarAsignacion:', error);
    res.status(500).json({ mensaje: 'Error al eliminar asignación', error: error.message });
  }
};

exports.obtenerAsignacionesDocente = async (req, res) => {
  try {
    const { docente_id } = req.params;
    const data = await Asignacion.obtenerPorDocente(docente_id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener asignaciones', error: error.message });
  }
};

exports.obtenerDocentesPorMateria = async (req, res) => {
  try {
    const { docente_id } = req.params;
    const data = await Asignacion.obtenerDocentesPorMateria(docente_id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener asignaciones', error: error.message });
  }
};

exports.obtenerTodas = async (req, res) => {
  try {
    const { limite = 50, pagina = 1 } = req.query;
    const offset = (pagina - 1) * limite;

    const data = await Asignacion.obtenerTodos(limite, offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener todas las asignaciones', error: error.message });
  }
};
exports.obtenerPorCurso = async (req, res) => {
  try {
    const { curso_id } = req.params;
    const query = `
      SELECT a.*, u.nombre as docente, c.nombre as curso, m.nombre as materia, g.nombre as grado
      FROM asignaciones a
      JOIN usuarios u ON u.id = a.docente_id
      JOIN cursos c ON c.id = a.curso_id
      JOIN materias m ON m.id = a.materia_id
      JOIN grados g ON g.id = a.grado_id
      WHERE a.curso_id = $1
    `;
    const result = await pool.query(query, [curso_id]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener asignaciones por curso', error: error.message });
  }
};
