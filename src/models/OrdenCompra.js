const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const OrdenCompra = sequelize.define('OrdenCompra', {
    NroOrdenC: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fechaEmision: {
        type: DataTypes.DATE,
        allowNull: false
    },
    Situacion: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    NrofacturaProv: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'ordencompra',
    timestamps: false
});

module.exports = OrdenCompra;