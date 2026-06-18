const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://musundire-farm.vercel.app',
    /\.vercel\.app$/,        // allow all vercel preview URLs
  ],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes Import
const broilerRoutes = require('./routes/broilerRoutes');
const layerRoutes = require('./routes/layerRoutes');
const miningRoutes = require('./routes/miningRoutes');
const activityRoutes = require('./routes/activityRoutes');
const saleRoutes = require('./routes/saleRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const authRoutes = require('./routes/authRoutes');

// Default Route
app.get('/', (req, res) => {
  res.send('Farm and Mining Management API is running...');
});

// API Routes
app.use('/api/broilers', broilerRoutes);
app.use('/api/layers', layerRoutes);
app.use('/api/mining', miningRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/sales', saleRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/auth', authRoutes);

// Start Server
const startServer = async () => {
  try {
    await sequelize.sync({ alter: true }); // Sync models with database
    console.log('Database synced successfully.');
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
  }
};

startServer();
