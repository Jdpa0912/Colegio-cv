const pool = require('../../config/db');


const Asignacion = {
  crear: async ({ docente_id, curso: curso_id, materia: materia_id, grado: grado_id, salon }) => {

  const cursoValido = await pool.query('SELECT 1 FROM cursos WHERE id = $1', [curso_id]);
  const materiaValida = await pool.query('SELECT 1 FROM materias WHERE id = $1', [materia_id]);
  const gradoValido = await pool.query('SELECT 1 FROM grados WHERE id = $1', [grado_id]);


    if (!cursoValido.rowCount) throw new Error('Curso no válido');
    if (!materiaValida.rowCount) throw new Error('Materia no válida');
    if (!gradoValido.rowCount) throw new Error('Grado no válido');

    const query = `
      INSERT INTO asignaciones (docente_id, curso_id, materia_id, grado_id, salon)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;
    const values = [docente_id, curso_id, materia_id, grado_id, salon];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  eliminarPorId: async (id) => {
  const query = `
    DELETE FROM asignaciones
    WHERE id = $1
    RETURNING *;
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0]; // Devuelve la asignación eliminada (o undefined si no existe)
},

  obtenerPorDocente: async (docente_id) => {
    const query = `
      SELECT a.*, c.nombre as curso, m.nombre as materia, g.nombre as grado
      FROM asignaciones a
      JOIN cursos c ON c.id = a.curso_id
      JOIN materias m ON m.id = a.materia_id
      JOIN grados g ON g.id = a.grado_id
      WHERE a.docente_id = $1
    `;
    const result = await pool.query(query, [docente_id]);
    return result.rows;
  },

  obtenerTodos: async (limite = 50, offset = 0) => {
    const query = `
  SELECT 
    a.id,
    a.docente_id,
    u.nombre AS docente,
    a.curso_id,
    c.nombre AS curso,
    a.materia_id,
    m.nombre AS materia,
    a.grado_id,
    g.nombre AS grado,
    a.salon
  FROM asignaciones a
  JOIN usuarios u ON u.id = a.docente_id
  JOIN cursos c ON c.id = a.curso_id
  JOIN materias m ON m.id = a.materia_id
  JOIN grados g ON g.id = a.grado_id
  ORDER BY a.id DESC
  LIMIT $1 OFFSET $2;

    `;
    const result = await pool.query(query, [limite, offset]);
    return result.rows;
  }

};

module.exports = Asignacion;
