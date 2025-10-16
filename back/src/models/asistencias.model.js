const pool = require('../../config/db');

const Asistencia = {
  crear: async ({ estudiante_id, fecha, estado }) => {
    const result = await pool.query(
      'INSERT INTO asistencias (estudiante_id, fecha, estado) VALUES ($1, $2, $3) RETURNING *',
      [estudiante_id, fecha, estado]
    );
    return result.rows[0];
  },

  obtenerPorCurso: async (curso_id) => {
    const result = await pool.query(`
      SELECT a.*, u.nombre AS estudiante
      FROM asistencias a
      JOIN usuarios u ON a.estudiante_id = u.id
      WHERE u.curso_id = $1
      ORDER BY fecha DESC
    `, [curso_id]);
    return result.rows;
  },

  obtenerPorEstudiante: async (estudiante_id) => {
    const result = await pool.query(`
      SELECT * FROM asistencias
      WHERE estudiante_id = $1
      ORDER BY fecha DESC
    `, [estudiante_id]);
    return result.rows;
  },

  obtenerPorFecha: async (fecha) => {
    const result = await pool.query(`
      SELECT a.*, u.nombre AS estudiante
      FROM asistencias a
      JOIN usuarios u ON u.id = a.usuario_id
      WHERE a.fecha = $1
      ORDER BY u.nombre
    `, [fecha]);
    return result.rows;
  },

  yaRegistrada: async (usuario_id) => {
    const result = await pool.query(`
      SELECT 1 FROM asistencias 
      WHERE usuario_id = $1 AND fecha = CURRENT_DATE
    `, [usuario_id]);
    return result.rowCount > 0;
  },

  obtenerPorFiltros: async (fecha, grado, curso) => {
  const query = `
    SELECT a.*, u.nombre AS estudiante, c.nombre AS curso
    FROM asistencias a
    JOIN usuarios u ON u.id = a.usuario_id
    JOIN cursos c ON c.id = a.curso_id
    WHERE a.fecha = $1
      AND c.nombre ILIKE $2
    ORDER BY u.nombre
  `;
  const result = await pool.query(query, [fecha, `%${curso}%`]);
  return result.rows;
},


};

module.exports = Asistencia;
