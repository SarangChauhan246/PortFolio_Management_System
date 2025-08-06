const PortfolioItemModel = require('../models/portfolioItemsModel');
const TransactionService = require('../services/transactionService');

const PortfolioItemService = {
  createItem: async (data) => {
    const { strategy_id, asset_id, quantity, average_cost } = data;
    return await PortfolioItemModel.create(strategy_id, asset_id, quantity, average_cost);
  },

  getAllItems: async () => {
    return await PortfolioItemModel.getAll();
  },

  getItemById: async (id) => {
    return await PortfolioItemModel.getById(id);
  },

  deleteItem: async (id) => {
    return await PortfolioItemModel.delete(id);
  },

  updateItem: async (item_id, quantity, average_cost) => {
    return await PortfolioItemModel.update(item_id, quantity, average_cost);
  },

  trade: async ({ strategy_id, asset_id, quantity, price, type }) => {
    const existingItem = await PortfolioItemModel.getByStrategyAndAsset(strategy_id, asset_id);

    if (type === 'BUY') {
      let item_id;
      if (existingItem) {
        const totalQuantity = existingItem.quantity + quantity;
        const totalCost = (existingItem.quantity * existingItem.average_cost) + (quantity * price);
        const avgCost = totalCost / totalQuantity;

        await PortfolioItemModel.update(existingItem.item_id, totalQuantity, avgCost);
        item_id = existingItem.item_id;
      } else {
        item_id = await PortfolioItemModel.create(strategy_id, asset_id, quantity, price);
      }

      await TransactionService.createTransaction({
        item_id,
        transaction_type: 'BUY',
        quantity,
        price,
        transaction_date: new Date()
      });

      return { message: 'Asset bought and transaction recorded' };
    }

    else if (type === 'SELL') {
      if (!existingItem || existingItem.quantity < quantity) {
        throw new Error('Not enough holdings to sell');
      }

      const item_id = existingItem.item_id;

      await TransactionService.createTransaction({
        item_id,
        transaction_type: 'SELL',
        quantity,
        price,
        transaction_date: new Date()
      });

      const remainingQuantity = existingItem.quantity - quantity;

      if (remainingQuantity === 0) {
        await PortfolioItemModel.delete(item_id);
        return { message: 'All shares sold, portfolio item deleted and transaction recorded' };
      } else {
        await PortfolioItemModel.update(item_id, remainingQuantity, existingItem.average_cost);
        return { message: 'Asset sold, quantity updated and transaction recorded' };
      }
    }

    else {
      throw new Error('Invalid trade type. Use BUY or SELL.');
    }
  }
};

module.exports = PortfolioItemService;
