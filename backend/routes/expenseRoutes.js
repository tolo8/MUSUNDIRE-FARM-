const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');

// Define routes for /api/expenses
router.get('/', expenseController.getAllExpenses);
router.post('/', expenseController.createExpense);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;
