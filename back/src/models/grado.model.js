const db = require('../../config/db');

const Grado = {
  obtenerTodos: async () => {
    const result = await db.query('SELECT * FROM grados ORDER BY nombre');
    return result.rows;
  },
};

module.exports = Grado;