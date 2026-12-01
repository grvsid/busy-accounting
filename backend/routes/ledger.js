const express = require('express');
const router = express.Router();
const Ledger = require('../models/ledger');

router.get('/', async (req, res) => {
  try {
    const ledgers = await Ledger.findAll();
    res.json(ledgers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const ledger = await Ledger.create(req.body);
    res.status(201).json(ledger);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;