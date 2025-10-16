const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/user.model');
const pool = require('../../config/db');


async function registrarUsuario(req, res) {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password || !rol) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }

    const rolesPermitidos = ['coordinador', 'admin', 'estudiante','docente', 'tecnico', 'psico', 'rector'];
    if (!rolesPermitidos.includes(rol)) {
      return res.status(400).json({ mensaje: 'Rol no permitido' });
    }

    const existe = await Usuario.buscarPorEmail(email);
    if (existe) {
      return res.status(409).json({ mensaje: 'El correo ya está registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const nuevoUsuario = await Usuario.crear(nombre, email, hashedPassword, rol);

    res.status(201).json({ mensaje: 'Usuario registrado correctamente', usuario: nuevoUsuario });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar usuario', error: error.message });
  }
}

async function iniciarSesion(req, res) {
  try {
    const { email, password } = req.body;

    const usuario = await Usuario.buscarPorEmail(email);
    if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
      return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      id: usuario.id,
      email: usuario.email,
      nombre: usuario.nombre,
      rol: usuario.rol
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el login', error: error.message });
  }
}

async function obtenerUsuariosPorRol(req, res) {
  const rol = req.query.rol;

  if (!rol) {
    return res.status(400).json({ mensaje: 'El parámetro "rol" es requerido' });
  }

  try {
    const resultado = await pool.query('SELECT id, nombre FROM usuarios WHERE rol = $1', [rol]);
    res.json(resultado.rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios por rol', error: error.message });
  }
}

module.exports = {
  registrarUsuario,
  iniciarSesion,
  obtenerUsuariosPorRol
};
