const transactionModel = require('../models/transactionModel');

exports.getTransactions = async () => {
  return await transactionModel.getAllTransactions();
};

exports.createTransaction = async (data) => {
  return await transactionModel.insertTransaction(data);
};
