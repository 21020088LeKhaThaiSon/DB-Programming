require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { Sequelize } = require('sequelize');

const app = express();

app.use(cors());
app.use(express.json());

const db = require('./models');

db.sequelize.sync().then(() => {
  console.log('Database synced');
}).catch(err => console.error('Sync error:', err));

const customersRouter = require('./routes/customers');
const ordersRouter = require('./routes/orders');
const productsRouter = require('./routes/products');
const reportsRouter = require('./routes/reports');
const chatbotRouter = require('./routes/chatbot');

app.use('/api/customers', customersRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/products', productsRouter);
app.use('/api/reports', reportsRouter);
app.use('/api/chatbot', chatbotRouter);

app.get('/', (req, res) => res.send('API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));