module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    employeeNumber: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    lastName: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    extension: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    officeCode: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    reportsTo: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    jobTitle: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  }, {
    tableName: 'employees',
    timestamps: false,
  });
  return Employee;
};