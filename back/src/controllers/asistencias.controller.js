const pool = require('../../config/db');

const crearAsistencia = async (req, res) => {
  const { curso_id, fecha, asistencias } = req.body;

  if (!curso_id || !fecha || !Array.isArray(asistencias)) {
    return res.status(400).json({ mensaje: 'Datos incompletos o inválidos' });
  }

  const query = `
    INSERT INTO asistencias (usuario_id, curso_id, fecha, estado, observacion)
    VALUES ($1, $2, $3, $4, $5)
  `;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const omitidos = [];

    for (const a of asistencias) {
      const yaExiste = await client.query(
        'SELECT 1 FROM asistencias WHERE usuario_id = $1 AND fecha = $2',
        [a.estudiante_id, fecha]
      );

      if (yaExiste.rowCount === 0) {
        await client.query(query, [
          a.estudiante_id,
          curso_id,
          fecha,
          a.estado,
          a.observacion || null
        ]);
      } else {
        omitidos.push(a.estudiante_id);
      }
    }

    await client.query('COMMIT');
    res.status(201).json({
      mensaje: 'Asistencias registradas exitosamente',
      omitidos
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error al crear asistencias:', error);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  } finally {
    client.release();
  }
};

const obtenerPorCurso = async (req, res) => {
  try {
    const { curso_id } = req.params;
    const asistencias = await require('../models/asistencias.model').obtenerPorCurso(curso_id);
    res.json(asistencias);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerPorEstudiante = async (req, res) => {
  try {
    const { estudiante_id } = req.params;
    const asistencias = await require('../models/asistencias.model').obtenerPorEstudiante(estudiante_id);
    res.json(asistencias);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerPorFecha = async (req, res) => {
  try {
    const { fecha } = req.params;
    const asistencias = await require('../models/asistencias.model').obtenerPorFecha(fecha);
    res.json(asistencias);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerPorFiltros = async (req, res) => {
  try {
    const { fecha, grado, curso } = req.query;
    if (!fecha || !grado || !curso) {
      return res.status(400).json({ mensaje: 'Debe enviar fecha, grado y curso' });
    }

    const asistencias = await require('../models/asistencias.model')
      .obtenerPorFiltros(fecha, grado, curso);
      
    res.json(asistencias);
  } catch (err) {
    console.error('Error al obtener historial por filtros:', err);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};


module.exports = {
  obtenerPorFiltros,
  crearAsistencia,
  obtenerPorCurso,
  obtenerPorEstudiante,
  obtenerPorFecha
};
