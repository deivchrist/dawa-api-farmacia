const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DetalleOrdenCompra = sequelize.define('DetalleOrdenCompra', {
    NroOrdenC: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    CodMedicamento: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    descripcion: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    montouni: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    }
}, {
    tableName: 'detalleordencompra',
    timestamps: false
});

module.exports = DetalleOrdenCompra;