const { Sale } = require('../models');

// Get all sales
exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.findAll({
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });
    res.json(sales);
  } catch (error) {
    console.error('Error fetching sales:', error);
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
};

// Create a new sale
exports.createSale = async (req, res) => {
  try {
    const { date, category, itemName, quantity, unitPrice, customerName, customerContact, invoiceNumber } = req.body;
    
    // Calculate total amount
    const totalAmount = parseFloat(quantity) * parseFloat(unitPrice);

    const newSale = await Sale.create({
      date,
      category,
      itemName,
      quantity,
      unitPrice,
      totalAmount,
      customerName,
      customerContact,
      invoiceNumber
    });
    res.status(201).json(newSale);
  } catch (error) {
    console.error('Error creating sale:', error);
    res.status(500).json({ error: 'Failed to create sale' });
  }
};

// Update an existing sale
exports.updateSale = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const sale = await Sale.findByPk(id);
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    if (updateData.quantity || updateData.unitPrice) {
      const q = updateData.quantity || sale.quantity;
      const up = updateData.unitPrice || sale.unitPrice;
      updateData.totalAmount = parseFloat(q) * parseFloat(up);
    }

    await sale.update(updateData);
    res.json(sale);
  } catch (error) {
    console.error('Error updating sale:', error);
    res.status(500).json({ error: 'Failed to update sale' });
  }
};

// Delete a sale
exports.deleteSale = async (req, res) => {
  try {
    const { id } = req.params;
    const sale = await Sale.findByPk(id);
    
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    await sale.destroy();
    res.json({ message: 'Sale deleted successfully' });
  } catch (error) {
    console.error('Error deleting sale:', error);
    res.status(500).json({ error: 'Failed to delete sale' });
  }
};
