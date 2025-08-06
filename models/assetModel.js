// backend/models/assetModel.js
const db = require('../db/connection');

exports.getAllAssets = async () => {
  try {
    const [results] = await db.query('SELECT * FROM Assets');
    return results;
  } catch (err) {
    throw err;
  }
};

exports.getAssetById = async (id) => {
  try {
    const [results] = await db.query('SELECT * FROM Assets WHERE asset_id = ?', [id]);
    return results[0];
  } catch (err) {
    throw err;
  }
};

exports.insertAsset = async ({ symbol, name, asset_type, date, close_price }) => {
  try {
    const [result] = await db.query(
      'INSERT INTO Assets (symbol, name, asset_type, date, close_price) VALUES (?, ?, ?, ?, ?)',
      [symbol, name, asset_type, date, close_price]
    );
    return result.insertId;
  } catch (err) {
    throw err;
  }
};

exports.updateAsset = async (id, { symbol, name, asset_type, date, close_price }) => {
  try {
    const [result] = await db.query(
      'UPDATE Assets SET symbol = ?, name = ?, asset_type = ?, date = ?, close_price = ? WHERE asset_id = ?',
      [symbol, name, asset_type, date, close_price, id]
    );
    return result.affectedRows;
  } catch (err) {
    throw err;
  }
};

exports.deleteAsset = async (id) => {
  try {
    const [result] = await db.query('DELETE FROM Assets WHERE asset_id = ?', [id]);
    return result.affectedRows;
  } catch (err) {
    throw err;
  }
};
