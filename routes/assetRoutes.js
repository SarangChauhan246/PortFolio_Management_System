const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');

// READ all assets
router.get('/', assetController.getAssets);

// READ one asset by ID
router.get('/:id', assetController.getAssetById);

// CREATE a new asset
router.post('/', assetController.createAsset);

// UPDATE an asset by ID
router.put('/:id', assetController.updateAsset);

// DELETE an asset by ID
router.delete('/:id', assetController.deleteAsset);

module.exports = router;
