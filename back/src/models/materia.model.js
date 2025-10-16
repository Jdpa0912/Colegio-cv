const db = require('../../config/db');

const Materia = {
  obtenerTodas: async () => {
    const result = await db.query('SELECT * FROM materias ORDER BY nombre');
    return result.rows;
  },

  obtenerPorCurso: async (curso_id) => {
    const result = await db.query(`
      SELECT mpc.*, m.nombre 
      FROM materias_por_curso mpc
      JOIN materias m ON mpc.materia_id = m.id
      WHERE mpc.curso_id = $1
    `, [curso_id]);
    return result.rows;
  }

};

module.exports = Materia;
