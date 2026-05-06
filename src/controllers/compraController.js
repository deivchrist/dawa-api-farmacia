const { OrdenCompra, DetalleOrdenCompra, Medicamento, sequelize } = require('../models');

const registrarCompra = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { fechaEmision, Situacion, Total, NrofacturaProv, CodLab, detalles } = req.body;

        const ordenCompra = await OrdenCompra.create({
            fechaEmision,
            Situacion,
            Total,
            NrofacturaProv,
            CodLab
        }, { transaction: t });

        for (const detalle of detalles) {
            await DetalleOrdenCompra.create({
                NroOrdenC: ordenCompra.NroOrdenC,
                CodMedicamento: detalle.CodMedicamento,
                descripcion: detalle.descripcion,
                cantidad: detalle.cantidad,
                precio: detalle.precio,
                montouni: detalle.montouni
            }, { transaction: t });

            const medicamento = await Medicamento.findByPk(detalle.CodMedicamento, { transaction: t });
            if (medicamento) {
                await medicamento.update({
                    stock: medicamento.stock + detalle.cantidad
                }, { transaction: t });
            }
        }

        await t.commit();
        res.status(201).json({ mensaje: 'Compra registrada exitosamente', ordenCompra });
    } catch (error) {
        await t.rollback();
        res.status(500).json({ mensaje: 'Error al registrar compra', error: error.message });
    }
};

module.exports = { registrarCompra };