const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');

// Define routes for /api/sales
router.get('/', saleController.getAllSales);
router.post('/', saleController.createSale);
router.put('/:id', saleController.updateSale);
router.delete('/:id', saleController.deleteSale);

module.exports = router;
