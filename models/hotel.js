// models/hotel.js
module.exports = (sequelize, DataTypes) => {
  const Hotel = sequelize.define("Hotel", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tipeKamar: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    kapasitasTamu: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    fasilitas: {
      type: DataTypes.TEXT,
    },
    tanggalPesan: {
      type: DataTypes.DATE,
    },
    lantai: {
      type: DataTypes.INTEGER,
    },
  });

  return Hotel;
};
