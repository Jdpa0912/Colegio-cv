const Grado = require('../models/grado.model');

exports.obtenerGrados = async (req, res) => {
  try {
    const grados = await Grado.obtenerTodos();
    res.json(grados);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};