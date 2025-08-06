const transactionService = require('../services/transactionService');

exports.getTransactions = async (req, res) => {
  try {
    const transactions = await transactionService.getTransactions();
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTransaction = async (req, res) => {
  try {
    const newTransactionId = await transactionService.createTransaction(req.body);
    res.status(201).json({ message: 'Transaction created', id: newTransactionId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
