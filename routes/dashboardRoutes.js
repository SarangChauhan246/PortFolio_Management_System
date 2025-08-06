const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

// Remove '/dashboard' from these paths:
router.get('/kpis', dashboardController.getKPIs);
router.get('/portfolio-trend', dashboardController.getPortfolioTrend);
router.get('/investment-by-type', dashboardController.getInvestmentByType);
router.get('/assets-per-strategy', dashboardController.getAssetsPerStrategy);
router.get('/price-trend/:assetId', dashboardController.getPriceTrend);

module.exports = router;
