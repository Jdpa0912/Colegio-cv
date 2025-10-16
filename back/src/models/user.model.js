const pool = require('../../config/db');

const Usuario = {
  crear: async (nombre, email, hashedPassword, rol) => {
    const query = `
      INSERT INTO usuarios (nombre, email, password, rol)
      VALUES ($1, $2, $3, $4)
      RETURNING id, nombre, email, rol
    `;
    const valores = [nombre, email, hashedPassword, rol];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0];
  },

  buscarPorEmail: async (email) => {
    const query = `
      SELECT id, nombre, email, password, rol
      FROM usuarios
      WHERE email = $1
    `;
    const resultado = await pool.query(query, [email]);
    return resultado.rows[0];
  },

  obtenerPorRol: async (rol) => {
    const result = await pool.query(
      'SELECT id, nombre, email FROM usuarios WHERE rol = $1',
      [rol.toLowerCase()]
    );
    return result.rows;
  },

 obtenerEstudiantesPorCurso: async (curso_id) => {
  const query = `
    SELECT u.id, u.nombre, u.email
    FROM estudiante_curso ec
    JOIN usuarios u ON ec.estudiante_id = u.id
    WHERE ec.curso_id = $1 AND u.rol = 'estudiante'
  `;
  const result = await pool.query(query, [curso_id]);
  return result.rows;
},

  obtenerTodosLosDocentes: async () => {
  const result = await pool.query(
    "SELECT id, nombre, email FROM usuarios WHERE rol = 'docente'"
  );
  return result.rows;
},


  obtenerDocentesPorMateria: async (materia_id) => {
    const query = `
      SELECT 
        u.id AS docente_id,
        u.nombre,
        u.email
      FROM docentes_materias dm
      JOIN usuarios u ON u.id = dm.usuario_id
      WHERE dm.materia_id = $1
      ORDER BY u.nombre;
    `;
    const result = await pool.query(query, [materia_id]);
    return result.rows;
  },
  
obtenerDocentesConMaterias: async () => {
    const query = `
      SELECT 
        u.id  AS docente_id, 
        u.nombre AS docente,
        u.email,
        m.id  AS materia_id,
        m.nombre AS materia
      FROM docentes_materias dm
      JOIN usuarios u ON dm.usuario_id = u.id
      JOIN materias m ON dm.materia_id = m.id
      ORDER BY u.nombre, m.nombre;
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  obtenerDocentesConMaterias: async () => {
    const query = `
      SELECT 
        u.id  AS docente_id, 
        u.nombre AS docente,
        u.email,
        m.id  AS materia_id,
        m.nombre AS materia
      FROM docentes_materias dm
      JOIN usuarios u ON dm.usuario_id = u.id
      JOIN materias m ON dm.materia_id = m.id
      ORDER BY u.nombre, m.nombre;
    `;
    const result = await pool.query(query);
    return result.rows;
  },
  
  asignarMateriaADocente: async ({ usuario_id, materia_id }) => {
    const yaExiste = await pool.query(`
      SELECT 1 FROM docentes_materias WHERE usuario_id = $1 AND materia_id = $2
    `, [usuario_id, materia_id]);

    if (yaExiste.rowCount > 0) {
      throw new Error('Esta materia ya está asignada a este docente');
    }

    const query = `
      INSERT INTO docentes_materias (usuario_id, materia_id)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const result = await pool.query(query, [usuario_id, materia_id]);
    return result.rows[0];
  }
};

module.exports = Usuario;
