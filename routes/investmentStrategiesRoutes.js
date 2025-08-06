const express = require('express');
const router = express.Router();
const strategyController = require('../controllers/investmentStrategies.controller');

router.get('/', strategyController.getAllStrategies);
router.get('/:id', strategyController.getStrategyById);
router.post('/', strategyController.createStrategy);
router.delete('/:id', strategyController.deleteStrategy);

module.exports = router;
