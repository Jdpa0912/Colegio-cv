const Observaciones = require('../models/observaciones.model');
const pool = require('../../config/db');
const { enviarObservacion } = require('../untils/mailer'); 

exports.crear = async (req, res) => {
  console.log("=== Solicitud recibida ===")
  try {
    console.log('Payload recibido en backend:', req.body); // Debug

    const { usuario_id, notificar } = req.body;
    if (!usuario_id) {
      return res.status(400).json({ mensaje: 'usuario_id es requerido' });
    }

    // Validar que el usuario sea un estudiante
    const result = await pool.query('SELECT rol FROM usuarios WHERE id = $1', [usuario_id]);
    console.log('Resultado de consulta rol:', result.rows); // Debug

    const rolUsuario = result.rows[0]?.rol?.trim().toLowerCase();
    if (!rolUsuario || rolUsuario !== 'estudiante') {
      return res.status(400).json({ mensaje: `El usuario ${usuario_id} no tiene el rol de ESTUDIANTE` });
    }

    // Crear la observación
    await Observaciones.crear(req.body);
    console.log('Observación creada correctamente'); // Debug

    // Enviar correo si se marcó notificar
    if (notificar) {
      try {
        const perfilPadre = await pool.query(`
          SELECT padre_correo, padre_nombre_completo, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido
          FROM perfiles_usuario
          WHERE usuario_id = $1
        `, [usuario_id]);

        console.log('Perfil del padre:', perfilPadre.rows); // Debug

        if (perfilPadre.rows.length && perfilPadre.rows[0].padre_correo) {
          const p = perfilPadre.rows[0];
          const nombreEstudiante = `${p.primer_nombre}${p.segundo_nombre ? ' ' + p.segundo_nombre : ''} ${p.primer_apellido} ${p.segundo_apellido}`;
          await enviarObservacion(p.padre_correo, p.padre_nombre_completo || 'Padre de Familia', nombreEstudiante);
        }
      } catch (e) {
        console.error('Error al enviar correo:', e.message);
      }
    }

    res.status(201).json({ mensaje: 'Observación registrada' });
  } catch (e) {
    console.error('Error en crear:', e);
    res.status(500).json({ mensaje: 'Error al crear la observación', error: e.message });
  }
};


exports.listar = async (_req, res) => {
  try {
    const rows = await Observaciones.listar();
    console.log('OBS listar -> rows:', rows.length);
    res.json(rows); // 👈 array plano
  } catch (e) {
    console.error('OBS listar error:', e);
    res.status(500).json({ mensaje: 'Error al listar', error: e.message });
  }
};

exports.listarPorRolDeOrigen = async (req, res) => {
  try {
    console.log('listarPorRolDeOrigen usuario_id=', req.params.usuario_id);
    const rows = await Observaciones.listarPorRolDeOrigen(req.params.usuario_id);
    res.json(rows); // 👈 array plano
  } catch (e) {
    console.error('OBS listarPorRolDeOrigen error:', e);
    res.status(500).json({ mensaje: 'Error al listar por rol', error: e.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM observaciones WHERE id = $1', [id]);
    res.json({ mensaje: 'Observación eliminada' });
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al eliminar observación', error: e.message });
  }
};

