const pool = require('../../config/db');

const Notificaciones = {
  obtenerPorUsuario: async (usuario_id) => {
    // Notificaciones
    const notificaciones = await pool.query(`
      SELECT id, mensaje, leido, creado_en, 'notificacion' AS origen, NULL AS tipo
      FROM notificaciones
      WHERE usuario_id = $1
    `, [usuario_id]);

    // Observaciones
    const observaciones = await pool.query(`
      SELECT id, texto AS mensaje, false AS leido, fecha AS creado_en, 'observacion' AS origen, tipo
      FROM observaciones
      WHERE usuario_id = $1
    `, [usuario_id]);

    // Combinar y ordenar por fecha descendente
    const todas = [...notificaciones.rows, ...observaciones.rows]
      .sort((a, b) => new Date(b.creado_en) - new Date(a.creado_en));

    return todas;
  }
};

module.exports = Notificaciones;
