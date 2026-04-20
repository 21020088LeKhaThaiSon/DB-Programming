const express = require('express');
const router = express.Router();
const db = require('../models');

// GET sales by year
router.get('/sales-by-year', async (req, res) => {
  try {
    const [results] = await db.sequelize.query(`
      SELECT YEAR(o.orderDate) as year, SUM(od.quantityOrdered * od.priceEach) as totalSales
      FROM orders o
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      WHERE o.status = 'Shipped'
      GROUP BY YEAR(o.orderDate)
      ORDER BY year
    `);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET top customers by total spent
router.get('/top-customers', async (req, res) => {
  try {
    const [results] = await db.sequelize.query(`
      SELECT c.customerName, SUM(od.quantityOrdered * od.priceEach) as totalSpent
      FROM customers c
      JOIN orders o ON c.customerNumber = o.customerNumber
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      WHERE o.status = 'Shipped'
      GROUP BY c.customerNumber
      ORDER BY totalSpent DESC
      LIMIT 10
    `);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET order summary (total orders, shipped, etc.)
router.get('/order-summary', async (req, res) => {
  try {
    const [results] = await db.sequelize.query(`
      SELECT status, COUNT(*) as count
      FROM orders
      GROUP BY status
    `);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// GET pivot data for orders + customers
router.get('/pivot-orders', async (req, res) => {
  try {
    const [results] = await db.sequelize.query(`
      SELECT o.orderNumber, o.orderDate, o.status, c.customerName, c.country, od.productCode, od.quantityOrdered, od.priceEach
      FROM orders o
      JOIN customers c ON o.customerNumber = c.customerNumber
      JOIN orderdetails od ON o.orderNumber = od.orderNumber
      ORDER BY o.orderDate DESC
    `);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;