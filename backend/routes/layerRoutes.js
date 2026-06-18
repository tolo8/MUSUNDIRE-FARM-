const express = require('express');
const router = express.Router();
const layerController = require('../controllers/layerController');

// Define routes for /api/layers
router.get('/', layerController.getAllFlocks);
router.post('/', layerController.createFlock);
router.put('/:id', layerController.updateFlock);
router.delete('/:id', layerController.deleteFlock);

module.exports = router;
