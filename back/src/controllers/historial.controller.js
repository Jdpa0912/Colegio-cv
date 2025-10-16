const Historial = require('../models/historial.model');

exports.listar = async (req, res) => {
  try {
    const data = await Historial.listar();
    res.json(data);
  } catch (e) {
    res.status(500).json({ mensaje: 'Error al obtener historial', error: e.message });
  }
};
