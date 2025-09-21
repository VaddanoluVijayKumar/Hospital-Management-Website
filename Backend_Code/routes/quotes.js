const express = require('express');
const router = express.Router();
const Quote = require('../models/Quote');

// GET all quotes (for admin view)
router.get('/', async (req, res) => {
    try {
        const quotes = await Quote.find();
        res.status(200).json(quotes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new quote (from the public form)
router.post('/', async (req, res) => {
    const quote = new Quote({
        name: req.body.name,
        email: req.body.email,
        service: req.body.service,
        details: req.body.details,
    });
    try {
        const newQuote = await quote.save();
        res.status(201).json(newQuote);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE a quote (admin functionality)
router.delete('/:id', async (req, res) => {
    try {
        const quote = await Quote.findById(req.params.id);
        if (!quote) return res.status(404).json({ message: 'Quote not found' });
        await quote.remove();
        res.status(200).json({ message: 'Quote deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;