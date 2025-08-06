const StrategyModel = require('../models/investmentStrategies.model');

const getAllStrategies = async () => {
  return await StrategyModel.getAllStrategies();
};

const getStrategyById = async (id) => {
  return await StrategyModel.getStrategyById(id);
};

const createStrategy = async (strategyData) => {
  return await StrategyModel.createStrategy(strategyData);
};

const deleteStrategy = async (id) => {
  return await StrategyModel.deleteStrategy(id);
};

module.exports = {
  getAllStrategies,
  getStrategyById,
  createStrategy,
  deleteStrategy,
};
