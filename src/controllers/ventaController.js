const { OrdenVenta, DetalleOrdenVta, Medicamento, sequelize } = require('../models');

const registrarVenta = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { fechaEmision, Motivo, Situacion, detalles } = req.body;

        for (const detalle of detalles) {
            const medicamento = await Medicamento.findByPk(detalle.CodMedicamento, { transaction: t });
            if (!medicamento || medicamento.stock < detalle.cantidadRequerida) {
                await t.rollback();
                return res.status(400).json({ 
                    mensaje: `Stock insuficiente para el medicamento ID ${detalle.CodMedicamento}` 
                });
            }
        }

        const ordenVenta = await OrdenVenta.create({
            fechaEmision,
            Motivo,
            Situacion
        }, { transaction: t });

        for (const detalle of detalles) {
            await DetalleOrdenVta.create({
                NroOrdenVta: ordenVenta.NroOrdenVta,
                CodMedicamento: detalle.CodMedicamento,
                descripcionMed: detalle.descripcionMed,
                cantidadRequerida: detalle.cantidadRequerida
            }, { transaction: t });

            const medicamento = await Medicamento.findByPk(detalle.CodMedicamento, { transaction: t });
            await medicamento.update({
                stock: medicamento.stock - detalle.cantidadRequerida
            }, { transaction: t });
        }

        await t.commit();
        res.status(201).json({ mensaje: 'Venta registrada exitosamente', ordenVenta });
    } catch (error) {
        await t.rollback();
        res.status(500).json({ mensaje: 'Error al registrar venta', error: error.message });
    }
};

module.exports = { registrarVenta };