// src/models/planeacion.model.js
const pool = require('../../config/db');

const Planeacion = {
  crear: async ({ usuario_id, curso, materia, grado, anio, archivo_url }) => {
    const query = `
      INSERT INTO planeaciones (usuario_id, curso, materia, grado, anio, archivo_url)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const values = [usuario_id, curso, materia, grado, anio, archivo_url];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  listarPorUsuario: async (usuario_id) => {
    const result = await pool.query(
      `SELECT * FROM planeaciones WHERE usuario_id = $1 ORDER BY creado_en DESC`,
      [usuario_id]
    );
    return result.rows;
  },

  listarTodas: async () => {
    const result = await pool.query(
      `SELECT p.*, u.nombre AS docente FROM planeaciones p JOIN usuarios u ON u.id = p.usuario_id ORDER BY creado_en DESC`
    );
    return result.rows;
  }
};

module.exports = Planeacion;
