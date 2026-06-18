const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MiningRecord = sequelize.define('MiningRecord', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  mineralType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  quantityExtractedKg: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  equipmentUsed: {
    type: DataTypes.STRING,
  },
  fuelConsumptionLiters: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  labourCost: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  notes: {
    type: DataTypes.TEXT,
  }
});

module.exports = MiningRecord;
