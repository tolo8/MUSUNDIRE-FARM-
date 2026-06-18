const { BroilerBatch } = require('../models');

// Get all broiler batches
exports.getAllBatches = async (req, res) => {
  try {
    const batches = await BroilerBatch.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(batches);
  } catch (error) {
    console.error('Error fetching broiler batches:', error);
    res.status(500).json({ error: 'Failed to fetch broiler batches' });
  }
};

// Create a new batch
exports.createBatch = async (req, res) => {
  try {
    const { batchNumber, numberOfChicks, arrivalDate } = req.body;
    const newBatch = await BroilerBatch.create({
      batchNumber,
      numberOfChicks,
      arrivalDate
    });
    res.status(201).json(newBatch);
  } catch (error) {
    console.error('Error creating broiler batch:', error);
    res.status(500).json({ error: 'Failed to create broiler batch' });
  }
};

// Update an existing batch (e.g., adding mortality, feed, etc.)
exports.updateBatch = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const batch = await BroilerBatch.findByPk(id);
    if (!batch) {
      return res.status(404).json({ error: 'Batch not found' });
    }

    await batch.update(updateData);
    res.json(batch);
  } catch (error) {
    console.error('Error updating broiler batch:', error);
    res.status(500).json({ error: 'Failed to update broiler batch' });
  }
};

// Delete a batch
exports.deleteBatch = async (req, res) => {
  try {
    const { id } = req.params;
    const batch = await BroilerBatch.findByPk(id);
    
    if (!batch) {
      return res.status(404).json({ error: 'Batch not found' });
    }

    await batch.destroy();
    res.json({ message: 'Batch deleted successfully' });
  } catch (error) {
    console.error('Error deleting broiler batch:', error);
    res.status(500).json({ error: 'Failed to delete broiler batch' });
  }
};
