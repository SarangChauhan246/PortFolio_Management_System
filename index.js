const express = require('express');


const cors = require('cors');
const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Route setup
const assetRoutes = require('./routes/assetRoutes');
app.use('/assets', assetRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Portfolio Management API is running.');
});

const transactionRoutes = require('./routes/transactionRoutes');
app.use('/transactions', transactionRoutes);

const portfolioItemsRoutes = require('./routes/portfolioItemsRoutes');

app.use('/portfolio-items', portfolioItemsRoutes);

const investmentStrategyRoutes = require('./routes/investmentStrategiesRoutes');
app.use('/strategies', investmentStrategyRoutes);

const dashboardRoutes = require('./routes/dashboardRoutes');
app.use('/dashboard', dashboardRoutes);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
