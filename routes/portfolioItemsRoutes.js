const express = require('express');
const router = express.Router();
const controller = require('../controllers/portfolioItemsController');

router.post('/trade', controller.trade);  // New route for buy/sell
router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.delete('/:id', controller.delete);

module.exports = router;
