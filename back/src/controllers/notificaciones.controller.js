const pool = require('../../config/db');
const Notificaciones = require('../models/notificaciones.model');

exports.obtenerPorUsuario = async (req, res) => {
  try {
    const usuarioId = parseInt(req.params.usuario_id);

    const result = await pool.query(
      `SELECT * FROM notificaciones WHERE usuario_id = $1 ORDER BY creado_en DESC`,
      [usuarioId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener notificaciones:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};


exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const existe = await pool.query(
      'SELECT id FROM notificaciones WHERE id = $1',
      [id]
    );

    if (existe.rowCount === 0) {
      return res.status(404).json({ mensaje: 'Notificación no encontrada' });
    }

    await pool.query('DELETE FROM notificaciones WHERE id = $1', [id]);

    res.json({ mensaje: 'Notificación eliminada correctamente' });
  } catch (e) {
    console.error('❌ Error al eliminar notificación:', e.message);
    res.status(500).json({
      mensaje: 'Error al eliminar notificación',
      error: e.message,
    });
  }
};