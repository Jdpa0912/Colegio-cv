const path = require('path');
const fs = require('fs');
const { LibroArchivo } = require('../untils/libro_archivo'); // ajusta si tu index exporta distinto

// POST /libros/upload  (usa uploadDocs.single('archivo'))
exports.subirArchivo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ mensaje: 'No se envió archivo' });
    }

    // ruta pública (requiere express.static('/uploads'))
    const publicPath = '/' + path.posix.join('uploads', 'libros', req.file.filename);

    const registro = await LibroArchivo.create({
      nombre_original: req.file.originalname,
      filename: req.file.filename,
      mime: req.file.mimetype || 'application/octet-stream',
      tamano: req.file.size,
      url: publicPath,
      creado_por: req.user?.id || null // si tienes auth
    });

    res.status(201).json({
      mensaje: 'Archivo cargado correctamente',
      data: registro
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: 'Error al subir archivo', error: err.message });
  }
};

// GET /libros
exports.listarArchivos = async (req, res) => {
  try {
    const lista = await LibroArchivo.findAll({
      order: [['created_at', 'DESC']]
    });
    res.json(lista);
  } catch (err) {
    res.status(500).json({ mensaje: 'No se pudo listar', error: err.message });
  }
};

// DELETE /libros/:id (opcional)
exports.eliminarArchivo = async (req, res) => {
  try {
    const { id } = req.params;
    const reg = await LibroArchivo.findByPk(id);
    if (!reg) return res.status(404).json({ mensaje: 'No encontrado' });

    // borra del disco
    const filePath = path.join(process.cwd(), 'uploads', 'libros', reg.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await reg.destroy();
    res.json({ mensaje: 'Eliminado' });
  } catch (err) {
    res.status(500).json({ mensaje: 'No se pudo eliminar', error: err.message });
  }
};
