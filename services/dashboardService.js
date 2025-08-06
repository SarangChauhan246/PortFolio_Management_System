const dashboardModel = require('../models/dashboardModel');

exports.getKPIs = () => dashboardModel.fetchKPIs();

exports.getPortfolioTrend = () => dashboardModel.fetchPortfolioTrend();

exports.getInvestmentByType = () => dashboardModel.fetchInvestmentByType();

exports.getAssetsPerStrategy = () => dashboardModel.fetchAssetsPerStrategy();

exports.getPriceTrend = (assetId) => dashboardModel.fetchPriceTrend(assetId);
