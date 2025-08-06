const dashboardService = require('../services/dashboardService');

exports.getKPIs = async (req, res) => {
  try {
    const data = await dashboardService.getKPIs();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPortfolioTrend = async (req, res) => {
  try {
    const data = await dashboardService.getPortfolioTrend();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getInvestmentByType = async (req, res) => {
  try {
    const data = await dashboardService.getInvestmentByType();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAssetsPerStrategy = async (req, res) => {
  try {
    const data = await dashboardService.getAssetsPerStrategy();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPriceTrend = async (req, res) => {
  try {
    const assetId = req.params.assetId;
    const data = await dashboardService.getPriceTrend(assetId);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};