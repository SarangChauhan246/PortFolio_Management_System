// models/dashboardModel.js
const db = require('../db/connection');
exports.fetchKPIs = async () => {
  const [rows] = await db.execute(`
    SELECT COUNT(*) AS total_transactions,
           SUM(quantity * price) AS total_volume
    FROM Transactions;
  `);
  return rows[0];
};

exports.fetchPortfolioTrend = async () => {
  const [rows] = await db.execute(`
    SELECT transaction_date, 
           SUM(CASE WHEN transaction_type = 'BUY' THEN quantity * price ELSE -quantity * price END) AS value
    FROM Transactions
    GROUP BY transaction_date
    ORDER BY transaction_date;
  `);
  return rows;
};

exports.fetchInvestmentByType = async () => {
  const [rows] = await db.execute(`
    SELECT a.asset_type, SUM(pi.quantity * pi.average_cost) AS total_investment
    FROM Portfolio_Items pi
    JOIN Assets a ON pi.asset_id = a.asset_id
    GROUP BY a.asset_type;
  `);
  return rows;
};

exports.fetchAssetsPerStrategy = async () => {
  const [rows] = await db.execute(`
    SELECT s.name AS strategy_name, COUNT(*) AS asset_count
    FROM Portfolio_Items pi
    JOIN Investment_Strategies s ON pi.strategy_id = s.strategy_id
    GROUP BY s.strategy_id;
  `);
  return rows;
};

exports.fetchPriceTrend = async (assetId) => {
  const [rows] = await db.execute(`
    SELECT transaction_date, price
    FROM Transactions
    WHERE item_id IN (
      SELECT item_id FROM Portfolio_Items WHERE asset_id = ?
    )
    ORDER BY transaction_date;
  `, [assetId]);
  return rows;
};