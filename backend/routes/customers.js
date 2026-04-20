const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const db = require('../models');

// GET all customers
router.get('/', async (req, res) => {
  try {
    const customers = await db.Customer.findAll();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET search customers
router.get('/search', async (req, res) => {
  try {
    const { q, city, country } = req.query;
    const where = {};

    if (q) {
      where[Op.or] = [
        { customerName: { [Op.like]: `%${q}%` } },
        { contactLastName: { [Op.like]: `%${q}%` } },
        { contactFirstName: { [Op.like]: `%${q}%` } },
      ];
    }
    if (city) where.city = city;
    if (country) where.country = country;

    const customers = await db.Customer.findAll({ where });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET customer by id
router.get('/:id', async (req, res) => {
  try {
    const customer = await db.Customer.findByPk(req.params.id);
    if (customer) {
      res.json(customer);
    } else {
      res.status(404).json({ error: 'Customer not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create customer
router.post('/', async (req, res) => {
  try {
    const customer = await db.Customer.create(req.body);
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update customer
router.put('/:id', async (req, res) => {
  try {
    const [updated] = await db.Customer.update(req.body, { where: { customerNumber: req.params.id } });
    if (updated) {
      const customer = await db.Customer.findByPk(req.params.id);
      res.json(customer);
    } else {
      res.status(404).json({ error: 'Customer not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE customer
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await db.Customer.destroy({ where: { customerNumber: req.params.id } });
    if (deleted) {
      res.json({ message: 'Customer deleted' });
    } else {
      res.status(404).json({ error: 'Customer not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;