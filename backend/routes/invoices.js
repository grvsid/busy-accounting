const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoice');

router.get('/', async (req, res) => {
  try {
    const invoices = await Invoice.findAll();
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { invoiceNumber, title, clientName, clientGST, amount, gstRate } = req.body;
    const gstAmount = (amount * gstRate) / 100;
    const totalAmount = parseFloat(amount) + parseFloat(gstAmount);
    
    const invoice = await Invoice.create({
      invoiceNumber,
      title,
      clientName,
      clientGST,
      amount,
      gstRate,
      gstAmount,
      totalAmount,
      status: 'sent'
    });
    
    res.status(201).json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;