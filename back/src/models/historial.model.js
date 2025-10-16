const pool = require('../../config/db');

const Historial = {
  registrar: async ({ usuario_id, modulo, accion }) => {
    await pool.query(`
      INSERT INTO historial_acciones (usuario_id, modulo, accion)
      VALUES ($1, $2, $3)
    `, [usuario_id, modulo, accion]);
  },

  listar: async () => {
    const result = await pool.query(`
      SELECT h.*, u.nombre AS usuario
      FROM historial_acciones h
      JOIN usuarios u ON u.id = h.usuario_id
      ORDER BY fecha DESC
    `);
    return result.rows;
  }
};

module.exports = Historial;
