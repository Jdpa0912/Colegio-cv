require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// estáticos: /uploads -> abre /uploads/libros/* y lo demás
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Ruta básica
app.get('/', (req, res) => {
  res.send('Servidor funcionando 🚀');
});

// Middleware de autenticación
const verificarToken = require('./src/middlewares/auth.middleware');

// ======================
//   RUTAS PRINCIPALES
// ======================

// Administración (incluye /libros y /libros/upload en el archivo de rutas)
app.use('/api/administracion', require('./src/routes/administracion.routes'));

// Auth
app.use('/api/auth', require('./src/routes/auth.routes'));

// Asistencias
app.use('/api/asistencias', require('./src/routes/asistencias.routes'));

// Asignaciones
app.use('/api/asignaciones', require('./src/routes/asignacion.routes'));

// Grados
app.use('/api/grados', require('./src/routes/grado.routes'));

// Cursos
app.use('/api/cursos', require('./src/routes/curso.routes'));

// Materias
app.use('/api/materias', require('./src/routes/materia.routes'));

// Usuarios
app.use('/api/usuarios', require('./src/routes/user.routes'));

// Observaciones
app.use('/api/observaciones', require('./src/routes/observaciones.routes'));

// Planeaciones
app.use('/api/planeacion', require('./src/routes/planeacion.routes'));

// Notas
app.use('/api/notas', require('./src/routes/notas.routes'));

// Notificaciones
app.use('/api/notificaciones', require('./src/routes/notificaciones.routes'));

// Historial
app.use('/api/historial', require('./src/routes/historial.routes'));

// Citaciones
app.use('/api/citaciones', require('./src/routes/citaciones.routes'));

// Perfil
app.use('/api/perfiles', require('./src/routes/perfil.routes'));

// Ruta protegida de ejemplo
app.get('/api/protegido', verificarToken, (req, res) => {
  res.json({ mensaje: 'Ruta protegida', usuario: req.usuario });
});

// Puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
