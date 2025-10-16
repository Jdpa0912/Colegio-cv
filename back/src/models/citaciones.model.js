const pool = require('../../config/db');

const Citaciones = {
  crear: async ({ estudiante_id, psico_id, fecha, hora, motivo, detalle }) => {
    const query = `
      INSERT INTO citaciones (estudiante_id, psico_id, fecha, hora, motivo, detalle)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const valores = [estudiante_id, psico_id, fecha, hora, motivo, detalle];
    const result = await pool.query(query, valores);
    return result.rows[0];
  },

  listarPorEstudiante: async (estudiante_id) => {
    const result = await pool.query(`
      SELECT * FROM citaciones
      WHERE estudiante_id = $1
      ORDER BY fecha DESC
    `, [estudiante_id]);
    return result.rows;
  },

  listarPorPsico: async (psico_id) => {
    const result = await pool.query(`
      SELECT * FROM citaciones
      WHERE psico_id = $1
      ORDER BY fecha DESC
    `, [psico_id]);
    return result.rows;
  },

  actualizarEstado: async (id, estado) => {
    const result = await pool.query(`
      UPDATE citaciones SET estado = $1
      WHERE id = $2 RETURNING *;
    `, [estado, id]);
    return result.rows[0];
  }
};

module.exports = Citaciones;
