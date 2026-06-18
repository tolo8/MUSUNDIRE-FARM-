const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BroilerBatch = sequelize.define('BroilerBatch', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  batchNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  numberOfChicks: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  arrivalDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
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
  averageWeightKg: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.ENUM('Active', 'Sold', 'Archived'),
    defaultValue: 'Active',
  }
});

module.exports = BroilerBatch;
