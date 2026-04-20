const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const db = require('../models');

// GET all orders
router.get('/', async (req, res) => {
  try {
    const orders = await db.Order.findAll();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET search orders
router.get('/search', async (req, res) => {
  try {
    const { q, status, startDate, endDate } = req.query;
    const where = {};

    if (q) {
      where[Op.or] = [
        { orderNumber: { [Op.like]: `%${q}%` } },
        { status: { [Op.like]: `%${q}%` } },
      ];
    }
    if (status) where.status = status;
    if (startDate || endDate) {
      where.orderDate = {};
      if (startDate) where.orderDate[Op.gte] = startDate;
      if (endDate) where.orderDate[Op.lte] = endDate;
    }

    const orders = await db.Order.findAll({ where });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET order by id
router.get('/:id', async (req, res) => {
  try {
    const order = await db.Order.findByPk(req.params.id, {
      include: [db.OrderDetail]
    });
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create order
router.post('/', async (req, res) => {
  try {
    const order = await db.Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update order
router.put('/:id', async (req, res) => {
  try {
    const [updated] = await db.Order.update(req.body, { where: { orderNumber: req.params.id } });
    if (updated) {
      const order = await db.Order.findByPk(req.params.id);
      res.json(order);
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE order
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await db.Order.destroy({ where: { orderNumber: req.params.id } });
    if (deleted) {
      res.json({ message: 'Order deleted' });
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;