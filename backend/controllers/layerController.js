const { LayerFlock } = require('../models');

// Get all layer flocks
exports.getAllFlocks = async (req, res) => {
  try {
    const flocks = await LayerFlock.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(flocks);
  } catch (error) {
    console.error('Error fetching layer flocks:', error);
    res.status(500).json({ error: 'Failed to fetch layer flocks' });
  }
};

// Create a new flock
exports.createFlock = async (req, res) => {
  try {
    const { flockName, numberOfBirds, startDate } = req.body;
    const newFlock = await LayerFlock.create({
      flockName,
      numberOfBirds,
      startDate
    });
    res.status(201).json(newFlock);
  } catch (error) {
    console.error('Error creating layer flock:', error);
    res.status(500).json({ error: 'Failed to create layer flock' });
  }
};

// Update an existing flock (e.g., adding eggs, feed, etc.)
exports.updateFlock = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const flock = await LayerFlock.findByPk(id);
    if (!flock) {
      return res.status(404).json({ error: 'Flock not found' });
    }

    await flock.update(updateData);
    res.json(flock);
  } catch (error) {
    console.error('Error updating layer flock:', error);
    res.status(500).json({ error: 'Failed to update layer flock' });
  }
};

// Delete a flock
exports.deleteFlock = async (req, res) => {
  try {
    const { id } = req.params;
    const flock = await LayerFlock.findByPk(id);
    
    if (!flock) {
      return res.status(404).json({ error: 'Flock not found' });
    }

    await flock.destroy();
    res.json({ message: 'Flock deleted successfully' });
  } catch (error) {
    console.error('Error deleting layer flock:', error);
    res.status(500).json({ error: 'Failed to delete layer flock' });
  }
};
