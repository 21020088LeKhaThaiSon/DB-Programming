const express = require('express');
const router = express.Router();

router.post('/chat', async (req, res) => {
  const { question } = req.body || {};
  if (!question) {
    return res.status(400).json({ error: 'question is required' });
  }

  const normalized = question.toLowerCase();
  let answer = 'Đây là trả lời mẫu. Tích hợp AI có thể được thêm vào sau để trả lời tự động.';

  if (normalized.includes('sales') || normalized.includes('doanh số')) {
    answer = 'Bạn có thể xem doanh số theo năm tại /api/reports/sales-by-year.';
  } else if (normalized.includes('top customer') || normalized.includes('khách hàng hàng đầu')) {
    answer = 'Bạn có thể xem top khách hàng tại /api/reports/top-customers.';
  } else if (normalized.includes('order') || normalized.includes('đơn hàng')) {
    answer = 'Bạn có thể tìm kiếm đơn hàng qua /api/orders/search?status=Shipped hoặc /api/orders.';
  } else if (normalized.includes('customer') || normalized.includes('khách hàng')) {
    answer = 'Bạn có thể tìm kiếm khách hàng qua /api/customers/search?q={tên}.';
  }

  res.json({ answer });
});

module.exports = router;
