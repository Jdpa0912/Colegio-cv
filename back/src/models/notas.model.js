const pool = require('../../config/db');

const Notas = {
  crear: async ({ usuario_id, asignacion_id, periodo, tipo_evaluacion, valor, porcentaje }) => {
    const query = `
      INSERT INTO notas (usuario_id, asignacion_id, periodo, tipo_evaluacion, valor, porcentaje)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const values = [usuario_id, asignacion_id, periodo, tipo_evaluacion, valor, porcentaje];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  listarPorEstudiante: async (usuario_id) => {
    const result = await pool.query(`
    SELECT 
      n.*, 
      u.nombre AS estudiante,
      m.nombre AS materia,
      c.nombre AS curso,
      g.nombre AS grado
    FROM notas n
    JOIN usuarios u ON u.id = n.usuario_id
    JOIN asignaciones a ON a.id = n.asignacion_id
    JOIN materias m ON m.id = a.materia_id
    JOIN cursos c ON c.id = a.curso_id
    JOIN grados g ON g.id = a.grado_id
    WHERE n.usuario_id = $1
    ORDER BY n.periodo, n.tipo_evaluacion;
  `, [usuario_id]);

    return result.rows;
  },

  listarPorAsignacion: async (asignacion_id) => {
    const query = `
    SELECT 
        u.id AS usuario_id,
        u.nombre AS estudiante,
        n.id AS nota_id,
        n.periodo,
        n.tipo_evaluacion,
        n.valor,
        n.porcentaje
    FROM asignaciones a
    INNER JOIN estudiante_curso ec 
            ON ec.curso_id = a.curso_id 
           AND ec.grado_id = a.grado_id
    INNER JOIN usuarios u ON u.id = ec.estudiante_id
    LEFT JOIN notas n 
           ON n.usuario_id = u.id 
          AND n.asignacion_id = a.id
    WHERE a.id = $1
    ORDER BY u.id;
  `;

    const result = await pool.query(query, [asignacion_id]);
    return result.rows;
  },

  actualizar: async (id, valor, porcentaje) => {
    const result = await pool.query(`
      UPDATE notas SET valor = $1, porcentaje = $2
      WHERE id = $3 RETURNING *;
    `, [valor, porcentaje, id]);
    return result.rows[0];
  }
};

module.exports = Notas;
