const router = require('express').Router();
const path = require('path');
// Si vas a guardar en BD aquí mismo, importa tu pool o db (opcional):
// const pool = require('../database'); // si usas node-postgres como en SIGELAB

const upload = require('../middlewares/upload.middleware');

/**
 * Subir archivo y devolver URL (estilo cv_url de SIGELAB)
 * FRONT lo usará para guardar junto con el resto de datos del libro.
 * POST /api/administracion/libros/upload  (campo: archivo)
 */
router.post('/libros/upload', upload.single('archivo'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ mensaje: 'No se envió archivo' });

    // Igual que SIGELAB: devolvemos una ruta pública tipo /uploads/...
    const doc_url = '/' + path.posix.join('uploads', 'libros', req.file.filename);

    // Si NO quieres guardar en BD aquí, simplemente devuelve doc_url:
    return res.status(201).json({
      mensaje: 'Archivo cargado correctamente',
      doc_url,
      filename: req.file.filename,
      mime: req.file.mimetype || 'application/octet-stream',
      size: req.file.size
    });

    // --------- OPCIONAL: guardar de una vez en BD (similar a ofertas_aplicadas.cv_url) ---------
    // const { libro_id } = req.body; // si el front manda el id del libro
    // await pool.query(
    //   'UPDATE libros SET doc_url = $1, updated_at = NOW() WHERE id = $2',
    //   [doc_url, libro_id]
    // );
    // return res.status(201).json({ mensaje: 'Archivo cargado y asignado', doc_url });
    // -------------------------------------------------------------------------------------------
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: 'Error al subir archivo', error: err.message });
  }
});

/**
 * (Opcional) Endpoint que crea/actualiza un libro incluyendo doc_url
 * para seguir el mismo flujo que SIGELAB: primero subes, recibes doc_url, luego guardas.
 */
router.post('/libros', async (req, res) => {
    try {
        const { titulo, autor, descripcion, doc_url } = req.body;
        const sql = `INSERT INTO libros(titulo, autor, descripcion, doc_url, created_at, updated_at)
          VALUES($1,$2,$3,$4,NOW(),NOW()) RETURNING *`;
        const { rows } = await pool.query(sql, [titulo, autor, descripcion, doc_url]);
        res.status(201).json(rows[0]);
    } catch (err) {
        res.status(500).json({ mensaje: 'No se pudo guardar el libro', error: err.message });
    }
});

module.exports = router;
