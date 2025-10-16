// Modelo para registrar cada archivo (PDF/XLSX) de Administración/Libros
// Tabla: libros_archivos
module.exports = (sequelize, DataTypes) => {
  const LibroArchivo = sequelize.define('LibroArchivo', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre_original: { type: DataTypes.STRING(255), allowNull: false },
    filename:        { type: DataTypes.STRING(255), allowNull: false }, // nombre en disco
    mime:            { type: DataTypes.STRING(120), allowNull: false },
    tamano:          { type: DataTypes.BIGINT,      allowNull: false },
    url:             { type: DataTypes.STRING(500), allowNull: false }, // /uploads/libros/xxx
    creado_por:      { type: DataTypes.INTEGER,     allowNull: true }   // opcional (id usuario)
  }, {
    tableName: 'libros_archivos',
    underscored: true,
    timestamps: true // created_at, updated_at
  });

  return LibroArchivo;
};
