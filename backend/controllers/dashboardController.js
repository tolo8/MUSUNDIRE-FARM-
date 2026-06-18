const { BroilerBatch, LayerFlock, MiningRecord, Sale, Expense, Activity } = require('../models');
const { Op, fn, col, literal } = require('sequelize');

exports.getStats = async (req, res) => {
  try {
    // Totals
    const totalRevenue = await Sale.sum('totalAmount') || 0;
    const totalExpenses = await Expense.sum('amount') || 0;
    const netProfit = totalRevenue - totalExpenses;

    // Counts
    const activeBroilers = await BroilerBatch.findAll({ where: { status: 'Active' } });
    const totalActiveBroilers = activeBroilers.reduce((sum, b) => sum + (b.numberOfChicks - b.mortality), 0);
    
    const activeFlocks = await LayerFlock.findAll({ where: { status: 'Active' } });
    const totalActiveLayers = activeFlocks.reduce((sum, f) => sum + (f.numberOfBirds - f.mortality), 0);
    const totalEggsYTD = activeFlocks.reduce((sum, f) => sum + f.dailyEggCollection, 0);

    const miningThisMonth = await MiningRecord.sum('quantityExtractedKg') || 0;

    // Recent activities
    const recentActivities = await Activity.findAll({
      order: [['date', 'DESC'], ['createdAt', 'DESC']],
      limit: 5
    });

    // Monthly revenue for chart (last 6 months)
    const monthlyRevenue = await Sale.findAll({
      attributes: [
        [fn('strftime', '%Y-%m', col('date')), 'month'],
        [fn('SUM', col('totalAmount')), 'total']
      ],
      group: [fn('strftime', '%Y-%m', col('date'))],
      order: [[literal('month'), 'ASC']],
      limit: 6
    });

    const monthlyExpenses = await Expense.findAll({
      attributes: [
        [fn('strftime', '%Y-%m', col('date')), 'month'],
        [fn('SUM', col('amount')), 'total']
      ],
      group: [fn('strftime', '%Y-%m', col('date'))],
      order: [[literal('month'), 'ASC']],
      limit: 6
    });

    // Sales by category
    const salesByCategory = await Sale.findAll({
      attributes: ['category', [fn('SUM', col('totalAmount')), 'total']],
      group: ['category']
    });

    // Expenses by category
    const expensesByCategory = await Expense.findAll({
      attributes: ['category', [fn('SUM', col('amount')), 'total']],
      group: ['category']
    });

    res.json({
      summary: {
        totalRevenue,
        totalExpenses,
        netProfit,
        totalActiveBroilers,
        totalActiveLayers,
        totalEggsYTD,
        miningThisMonth
      },
      recentActivities,
      monthlyRevenue,
      monthlyExpenses,
      salesByCategory,
      expensesByCategory
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};
