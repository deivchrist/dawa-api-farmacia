const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Medicamento = sequelize.define('Medicamento', {
    CodMedicamento: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    descripcionMed: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fechaFabricacion: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    fechaVencimiento: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    Presentacion: {
        type: DataTypes.STRING,
        allowNull: false
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    precioVentaUni: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    precioVentaPres: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    Marca: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'medicamento',
    timestamps: false
});

module.exports = Medicamento;