const sequelize = require('../config/db');
const Usuario = require('./Usuario');
const Medicamento = require('./Medicamento');
const Laboratorio = require('./Laboratorio');
const OrdenCompra = require('./OrdenCompra');
const OrdenVenta = require('./OrdenVenta');
const Especialidad = require('./Especialidad');
const TipoMedic = require('./TipoMedic');
const DetalleOrdenCompra = require('./DetalleOrdenCompra');
const DetalleOrdenVta = require('./DetalleOrdenVta');

Laboratorio.hasMany(OrdenCompra, { foreignKey: 'CodLab' });
OrdenCompra.belongsTo(Laboratorio, { foreignKey: 'CodLab' });

Especialidad.hasMany(Medicamento, { foreignKey: 'CodEspec' });
Medicamento.belongsTo(Especialidad, { foreignKey: 'CodEspec' });

TipoMedic.hasMany(Medicamento, { foreignKey: 'CodTipoMed' });
Medicamento.belongsTo(TipoMedic, { foreignKey: 'CodTipoMed' });

OrdenCompra.hasMany(DetalleOrdenCompra, { foreignKey: 'NroOrdenC' });
DetalleOrdenCompra.belongsTo(OrdenCompra, { foreignKey: 'NroOrdenC' });

Medicamento.hasMany(DetalleOrdenCompra, { foreignKey: 'CodMedicamento' });
DetalleOrdenCompra.belongsTo(Medicamento, { foreignKey: 'CodMedicamento' });

OrdenVenta.hasMany(DetalleOrdenVta, { foreignKey: 'NroOrdenVta' });
DetalleOrdenVta.belongsTo(OrdenVenta, { foreignKey: 'NroOrdenVta' });

Medicamento.hasMany(DetalleOrdenVta, { foreignKey: 'CodMedicamento' });
DetalleOrdenVta.belongsTo(Medicamento, { foreignKey: 'CodMedicamento' });

module.exports = {
    sequelize,
    Usuario,
    Medicamento,
    Laboratorio,
    OrdenCompra,
    OrdenVenta,
    Especialidad,
    TipoMedic,
    DetalleOrdenCompra,
    DetalleOrdenVta
};