const db = require('../../config/db');

const Perfil = {};

// Obtener perfil por usuario
Perfil.obtenerPorUsuario = async (usuario_id) => {
  const consulta = 'SELECT * FROM perfiles_usuario WHERE usuario_id = $1 LIMIT 1';
  const { rows } = await db.query(consulta, [usuario_id]);
  return rows[0]; // puede ser undefined si no existe
};

// Crear nuevo perfil
Perfil.crear = async ({ usuario_id, direccion, telefono, info_medica, contacto_emergencia, padre_nombre_completo, padre_correo, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido }) => {
  const consulta = `
    INSERT INTO perfiles_usuario (usuario_id, direccion, telefono, info_medica, contacto_emergencia, padre_nombre_completo, padre_correo, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING *
  `;
  const valores = [usuario_id, direccion, telefono, info_medica, contacto_emergencia, padre_nombre_completo, padre_correo, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido];
  const { rows } = await db.query(consulta, valores);
  return rows[0];
};

// Actualizar perfil existente
Perfil.actualizar = async (usuario_id, { direccion, telefono, info_medica, contacto_emergencia, padre_nombre_completo, padre_correo, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido }) => {
  const consulta = `
    UPDATE perfiles_usuario
    SET direccion = $1, telefono = $2, info_medica = $3, contacto_emergencia = $4,
        padre_nombre_completo = $5, padre_correo = $6, primer_nombre = $7,
        segundo_nombre = $8, primer_apellido = $9, segundo_apellido = $10,
        actualizado_en = CURRENT_TIMESTAMP
    WHERE usuario_id = $11
    RETURNING *
  `;
  const valores = [direccion, telefono, info_medica, contacto_emergencia, padre_nombre_completo, padre_correo, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, usuario_id];
  const { rows } = await db.query(consulta, valores);
  return rows[0];
};

module.exports = Perfil;
