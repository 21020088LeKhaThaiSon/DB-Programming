module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    orderNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    orderDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    requiredDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    shippedDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    customerNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: 'orders',
    timestamps: false,
  });
  return Order;
};