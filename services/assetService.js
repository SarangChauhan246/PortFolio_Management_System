// backend/services/assetService.js
const assetModel = require('../models/assetModel');

// Get all assets
exports.getAssets = async () => {
  return await assetModel.getAllAssets();
};

// Get a single asset by ID
exports.getAssetById = async (id) => {
  return await assetModel.getAssetById(id);
};

// Create a new asset
exports.createAsset = async (data) => {
  // You can add validation or transformation here
  return await assetModel.insertAsset(data);
};

// Update an existing asset
exports.updateAsset = async (id, data) => {
  return await assetModel.updateAsset(id, data);
};

// Delete an asset
exports.deleteAsset = async (id) => {
  return await assetModel.deleteAsset(id);
};
