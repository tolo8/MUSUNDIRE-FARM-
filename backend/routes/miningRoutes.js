const express = require('express');
const router = express.Router();
const miningController = require('../controllers/miningController');

// Define routes for /api/mining
router.get('/', miningController.getAllRecords);
router.post('/', miningController.createRecord);
router.put('/:id', miningController.updateRecord);
router.delete('/:id', miningController.deleteRecord);

module.exports = router;
