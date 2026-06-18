const { Activity } = require('../models');

// Get all activities
exports.getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.findAll({
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });
    res.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
};

// Create a new activity
exports.createActivity = async (req, res) => {
  try {
    const { date, department, activityType, personResponsible, notes, status } = req.body;
    const newActivity = await Activity.create({
      date,
      department,
      activityType,
      personResponsible,
      notes,
      status: status || 'Pending'
    });
    res.status(201).json(newActivity);
  } catch (error) {
    console.error('Error creating activity:', error);
    res.status(500).json({ error: 'Failed to create activity' });
  }
};

// Update an existing activity
exports.updateActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const activity = await Activity.findByPk(id);
    if (!activity) {
      return res.status(404).json({ error: 'Activity not found' });
    }

    await activity.update(updateData);
    res.json(activity);
  } catch (error) {
    console.error('Error updating activity:', error);
    res.status(500).json({ error: 'Failed to update activity' });
  }
};

// Delete an activity
exports.deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const activity = await Activity.findByPk(id);
    
    if (!activity) {
      return res.status(404).json({ error: 'Activity not found' });
    }

    await activity.destroy();
    res.json({ message: 'Activity deleted successfully' });
  } catch (error) {
    console.error('Error deleting activity:', error);
    res.status(500).json({ error: 'Failed to delete activity' });
  }
};
