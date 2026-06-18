const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Expense = sequelize.define('Expense', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  category: {
    type: DataTypes.ENUM('Feed Cost', 'Medication Cost', 'Labour Cost', 'Fuel Cost', 'Equipment Cost', 'Transport Cost', 'Mining Cost', 'Other'),
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  receiptNumber: {
    type: DataTypes.STRING,
  }
});

module.exports = Expense;
