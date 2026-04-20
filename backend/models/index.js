const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.ProductLine = require('./ProductLine')(sequelize, Sequelize);
db.Product = require('./Product')(sequelize, Sequelize);
db.Office = require('./Office')(sequelize, Sequelize);
db.Employee = require('./Employee')(sequelize, Sequelize);
db.Customer = require('./Customer')(sequelize, Sequelize);
db.Payment = require('./Payment')(sequelize, Sequelize);
db.Order = require('./Order')(sequelize, Sequelize);
db.OrderDetail = require('./OrderDetail')(sequelize, Sequelize);

// Associations
// ProductLine has many Products
db.ProductLine.hasMany(db.Product, { foreignKey: 'productLine' });
db.Product.belongsTo(db.ProductLine, { foreignKey: 'productLine' });

// Office has many Employees
db.Office.hasMany(db.Employee, { foreignKey: 'officeCode' });
db.Employee.belongsTo(db.Office, { foreignKey: 'officeCode' });

// Employee self-reference for reportsTo
db.Employee.hasMany(db.Employee, { foreignKey: 'reportsTo', as: 'subordinates' });
db.Employee.belongsTo(db.Employee, { foreignKey: 'reportsTo', as: 'manager' });

// Employee has many Customers
db.Employee.hasMany(db.Customer, { foreignKey: 'salesRepEmployeeNumber' });
db.Customer.belongsTo(db.Employee, { foreignKey: 'salesRepEmployeeNumber' });

// Customer has many Payments
db.Customer.hasMany(db.Payment, { foreignKey: 'customerNumber' });
db.Payment.belongsTo(db.Customer, { foreignKey: 'customerNumber' });

// Customer has many Orders
db.Customer.hasMany(db.Order, { foreignKey: 'customerNumber' });
db.Order.belongsTo(db.Customer, { foreignKey: 'customerNumber' });

// Order has many OrderDetails
db.Order.hasMany(db.OrderDetail, { foreignKey: 'orderNumber' });
db.OrderDetail.belongsTo(db.Order, { foreignKey: 'orderNumber' });

// Product has many OrderDetails
db.Product.hasMany(db.OrderDetail, { foreignKey: 'productCode' });
db.OrderDetail.belongsTo(db.Product, { foreignKey: 'productCode' });

module.exports = db;