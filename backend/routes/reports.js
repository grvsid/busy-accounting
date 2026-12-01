const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoice');
const Expense = require('../models/expense');

router.get('/summary', async (req, res) => {
  try {
    const invoices = await Invoice.findAll();
    const expenses = await Expense.findAll();

    const totalSales = invoices.reduce((sum, inv) => sum + parseFloat(inv.totalAmount || 0), 0);
    const totalGSTCollected = invoices.reduce((sum, inv) => sum + parseFloat(inv.gstAmount || 0), 0);
    const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
    const netProfit = totalSales - totalExpenses;

    res.json({
      totalSales,
      totalGSTCollected,
      totalExpenses,
      netProfit,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;