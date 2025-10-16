const pool = require('../../config/db');

const Observaciones = {
  crear: async ({ usuario_id, texto, tipo, notificar = false, creado_por }) => {
    const fecha = new Date();
    const query = `
      INSERT INTO observaciones (usuario_id, fecha, texto, tipo, notificar, creado_por)
      VALUES ($1, $2, $3, $4, $5, $6)
    `;
    const values = [usuario_id, fecha, texto, tipo, notificar, creado_por || null];
    await pool.query(query, values);
  },

  listar: async () => {
    const result = await pool.query(`
      SELECT 
        o.id,
        o.usuario_id,
        u.nombre        AS estudiante,
        o.texto,
        o.tipo,
        o.notificar,
        o.fecha,
        COALESCE(au.nombre, 'Sistema') AS autor,
        COALESCE(au.rol,    'N/A')     AS rol
      FROM observaciones o
      JOIN usuarios u   ON u.id  = o.usuario_id
      LEFT JOIN usuarios au ON au.id = o.creado_por
      ORDER BY o.fecha DESC
    `);
    return result.rows;
  },

  listarPorRolDeOrigen: async (usuario_id) => {
    const result = await pool.query(`
      SELECT 
        o.id,
        o.usuario_id,
        u.nombre AS estudiante,
        o.texto,
        o.tipo,
        o.notificar,
        o.fecha,
        COALESCE(au.nombre, 'Sistema') AS autor,
        COALESCE(au.rol,    'N/A')     AS rol
      FROM observaciones o
      JOIN usuarios u   ON u.id  = o.usuario_id
      LEFT JOIN usuarios au ON au.id = o.creado_por
      WHERE o.usuario_id = $1
      ORDER BY o.fecha DESC
    `, [usuario_id]);
    return result.rows;
  }
};

module.exports = Observaciones;
