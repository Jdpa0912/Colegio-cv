const db = require('../../config/db');

const Curso = {
  obtenerPorGrado: async (gradoId) => {
    const result = await db.query('SELECT * FROM cursos WHERE grado_id = $1 ORDER BY nombre', [gradoId]);
    return result.rows;
  },
};

module.exports = Curso;