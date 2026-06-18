const sequelize = require('../config/database');
const User = require('./User');
const BroilerBatch = require('./BroilerBatch');
const LayerFlock = require('./LayerFlock');
const MiningRecord = require('./MiningRecord');
const Activity = require('./Activity');
const Sale = require('./Sale');
const Expense = require('./Expense');

// Define any associations here if needed beyond what's in the individual model files

module.exports = {
  sequelize,
  User,
  BroilerBatch,
  LayerFlock,
  MiningRecord,
  Activity,
  Sale,
  Expense
};
