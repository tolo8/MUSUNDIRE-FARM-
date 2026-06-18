const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LayerFlock = sequelize.define('LayerFlock', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  flockName: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  numberOfBirds: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  startDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  dailyEggCollection: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  feedConsumptionKg: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  medicationCost: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  mortality: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.ENUM('Active', 'Culled', 'Archived'),
    defaultValue: 'Active',
  }
});

module.exports = LayerFlock;
