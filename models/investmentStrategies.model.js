// backend/models/strategyModel.js
const db = require('../db/connection');

// Get all strategies
const getAllStrategies = async () => {
  try {
    const [results] = await db.query('SELECT * FROM Investment_Strategies');
    return results;
  } catch (err) {
    throw err;
  }
};

// Get strategy by ID
const getStrategyById = async (id) => {
  try {
    const [results] = await db.query(
      'SELECT * FROM Investment_Strategies WHERE strategy_id = ?',
      [id]
    );
    return results[0];
  } catch (err) {
    throw err;
  }
};

// Create new strategy
const createStrategy = async ({ name, description }) => {
  try {
    const [result] = await db.query(
      'INSERT INTO Investment_Strategies (name, description) VALUES (?, ?)',
      [name, description]
    );
    return { strategy_id: result.insertId, name, description };
  } catch (err) {
    throw err;
  }
};

// Delete strategy
const deleteStrategy = async (id) => {
  try {
    const [result] = await db.query(
      'DELETE FROM Investment_Strategies WHERE strategy_id = ?',
      [id]
    );
    return result.affectedRows;
  } catch (err) {
    throw err;
  }
};

module.exports = {
  getAllStrategies,
  getStrategyById,
  createStrategy,
  deleteStrategy,
};
