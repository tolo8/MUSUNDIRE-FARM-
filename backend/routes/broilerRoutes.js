const express = require('express');
const router = express.Router();
const broilerController = require('../controllers/broilerController');

// Define routes for /api/broilers
router.get('/', broilerController.getAllBatches);
router.post('/', broilerController.createBatch);
router.put('/:id', broilerController.updateBatch);
router.delete('/:id', broilerController.deleteBatch);

module.exports = router;
