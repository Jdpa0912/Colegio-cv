const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ mensaje: 'Acceso denegado' });

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(403).json({ mensaje: 'Token inválido' });
  }
}

module.exports = verificarToken;
