module.exports = (sequelize, DataTypes) => {
  const OrderDetail = sequelize.define('OrderDetail', {
    orderNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    productCode: {
      type: DataTypes.STRING(15),
      primaryKey: true,
    },
    quantityOrdered: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    priceEach: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
    },
    orderLineNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: 'orderdetails',
    timestamps: false,
  });
  return OrderDetail;
};