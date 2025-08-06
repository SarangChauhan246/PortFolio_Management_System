const StrategyService = require('../services/investmentStrategies.service');

const getAllStrategies = async (req, res) => {
  try {
    const strategies = await StrategyService.getAllStrategies();
    res.status(200).json(strategies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getStrategyById = async (req, res) => {
  try {
    const strategy = await StrategyService.getStrategyById(req.params.id);
    if (!strategy) {
      return res.status(404).json({ error: 'Strategy not found' });
    }
    res.status(200).json(strategy);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createStrategy = async (req, res) => {
  try {
    const newStrategy = await StrategyService.createStrategy(req.body);
    res.status(201).json(newStrategy);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteStrategy = async (req, res) => {
  try {
    await StrategyService.deleteStrategy(req.params.id);
    res.status(200).json({ message: 'Strategy deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllStrategies,
  getStrategyById,
  createStrategy,
  deleteStrategy,
};
