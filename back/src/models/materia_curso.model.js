const db = require('../../config/db');

const MateriaCurso = {
  obtenerPorCurso: async (curso) => {
    const result = await db.query('SELECT * FROM materias_por_curso WHERE curso_id = $1', [curso]);
    return result.rows;
  },
};

module.exports = MateriaCurso;