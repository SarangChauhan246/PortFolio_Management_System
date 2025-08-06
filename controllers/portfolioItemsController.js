const PortfolioItemService = require('../services/portfolioItemsService');

const PortfolioItemController = {
  // Trade logic (BUY / SELL)
  trade: async (req, res) => {
    try {
      const result = await PortfolioItemService.trade(req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Existing CRUD
  create: async (req, res) => {
    try {
      const insertId = await PortfolioItemService.createItem(req.body);
      res.status(201).json({ message: 'Portfolio item created', item_id: insertId });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getAll: async (req, res) => {
    try {
      const rows = await PortfolioItemService.getAllItems();
      res.json(rows);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const item = await PortfolioItemService.getItemById(req.params.id);
      if (!item) {
        return res.status(404).json({ error: 'Item not found' });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      await PortfolioItemService.deleteItem(req.params.id);
      res.json({ message: 'Portfolio item deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = PortfolioItemController;
