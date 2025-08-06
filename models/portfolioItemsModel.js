const db = require('../db/connection');

const PortfolioItemModel = {
  create: async (strategy_id, asset_id, quantity, average_cost) => {
    const sql = `
      INSERT INTO Portfolio_Items (strategy_id, asset_id, quantity, average_cost)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [strategy_id, asset_id, quantity, average_cost]);
    return result.insertId;
  },

  getAll: async () => {
    const sql = `
      SELECT pi.*, a.symbol, a.name AS asset_name, s.name AS strategy_name
      FROM Portfolio_Items pi
      JOIN Assets a ON pi.asset_id = a.asset_id
      JOIN Investment_Strategies s ON pi.strategy_id = s.strategy_id
    `;
    const [results] = await db.query(sql);
    return results;
  },

  getById: async (id) => {
    const sql = `
      SELECT pi.*, a.symbol, a.name AS asset_name, s.name AS strategy_name
      FROM Portfolio_Items pi
      JOIN Assets a ON pi.asset_id = a.asset_id
      JOIN Investment_Strategies s ON pi.strategy_id = s.strategy_id
      WHERE pi.item_id = ?
    `;
    const [results] = await db.query(sql, [id]);
    return results[0];
  },

  delete: async (id) => {
    const sql = `DELETE FROM Portfolio_Items WHERE item_id = ?`;
    const [result] = await db.query(sql, [id]);
    return result.affectedRows;
  },

  update: async (item_id, quantity, average_cost) => {
    const sql = `
      UPDATE Portfolio_Items
      SET quantity = ?, average_cost = ?
      WHERE item_id = ?
    `;
    const [result] = await db.query(sql, [quantity, average_cost, item_id]);
    return result.affectedRows;
  },

  getByStrategyAndAsset: async (strategy_id, asset_id) => {
    const sql = `
      SELECT * FROM Portfolio_Items
      WHERE strategy_id = ? AND asset_id = ?
    `;
    const [results] = await db.query(sql, [strategy_id, asset_id]);
    return results[0];
  }
};

module.exports = PortfolioItemModel;
