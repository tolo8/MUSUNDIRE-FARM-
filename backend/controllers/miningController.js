const { MiningRecord } = require('../models');

// Get all mining records
exports.getAllRecords = async (req, res) => {
  try {
    const records = await MiningRecord.findAll({
      order: [['date', 'DESC']]
    });
    res.json(records);
  } catch (error) {
    console.error('Error fetching mining records:', error);
    res.status(500).json({ error: 'Failed to fetch mining records' });
  }
};

// Create a new record
exports.createRecord = async (req, res) => {
  try {
    const { date, mineralType, quantityExtractedKg, equipmentUsed, fuelConsumptionLiters, labourCost, notes } = req.body;
    const newRecord = await MiningRecord.create({
      date,
      mineralType,
      quantityExtractedKg,
      equipmentUsed,
      fuelConsumptionLiters,
      labourCost,
      notes
    });
    res.status(201).json(newRecord);
  } catch (error) {
    console.error('Error creating mining record:', error);
    res.status(500).json({ error: 'Failed to create mining record' });
  }
};

// Update an existing record
exports.updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const record = await MiningRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }

    await record.update(updateData);
    res.json(record);
  } catch (error) {
    console.error('Error updating mining record:', error);
    res.status(500).json({ error: 'Failed to update mining record' });
  }
};

// Delete a record
exports.deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await MiningRecord.findByPk(id);
    
    if (!record) {
      return res.status(404).json({ error: 'Record not found' });
    }

    await record.destroy();
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Error deleting mining record:', error);
    res.status(500).json({ error: 'Failed to delete mining record' });
  }
};
