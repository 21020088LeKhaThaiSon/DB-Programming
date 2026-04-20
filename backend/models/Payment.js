module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment', {
    customerNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    checkNumber: {
      type: DataTypes.STRING(50),
      primaryKey: true,
    },
    paymentDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
    },
  }, {
    tableName: 'payments',
    timestamps: false,
  });
  return Payment;
};