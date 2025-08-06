// backend/controllers/assetController.js
const assetService = require('../services/assetService');

// GET /assets - fetch all assets
exports.getAssets = async (req, res) => {
  try {
    const assets = await assetService.getAssets();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /assets/:id - fetch single asset
exports.getAssetById = async (req, res) => {
  try {
    const asset = await assetService.getAssetById(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }
    res.json(asset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /assets - create asset
exports.createAsset = async (req, res) => {
  try {
    const newAssetId = await assetService.createAsset(req.body);
    res.status(201).json({ message: 'Asset created', id: newAssetId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /assets/:id - update asset
exports.updateAsset = async (req, res) => {
  try {
    const result = await assetService.updateAsset(req.params.id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Asset not found' });
    }
    res.json({ message: 'Asset updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /assets/:id - delete asset
exports.deleteAsset = async (req, res) => {
  try {
    const result = await assetService.deleteAsset(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Asset not found' });
    }
    res.json({ message: 'Asset deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
