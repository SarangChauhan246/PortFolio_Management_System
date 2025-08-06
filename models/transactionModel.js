const db = require('../db/connection');

// Get all transactions
exports.getAllTransactions = async () => {
  const [rows] = await db.query('SELECT * FROM Transactions');
  return rows;
};

// Add a new transaction
exports.insertTransaction = async ({ item_id, transaction_type, quantity, price, transaction_date }) => {
  const sql = `
    INSERT INTO Transactions (item_id, transaction_type, quantity, price, transaction_date)
    VALUES (?, ?, ?, ?, ?)
  `;
  const [result] = await db.query(sql, [item_id, transaction_type, quantity, price, transaction_date]);
  return result.insertId;
};
