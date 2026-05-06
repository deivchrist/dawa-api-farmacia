const { Medicamento } = require('../models');

const crearMedicamento = async (req, res) => {
    try {
        const nuevoMedicamento = await Medicamento.create(req.body);
        res.status(201).json(nuevoMedicamento);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear medicamento', error: error.message });
    }
};

const listarMedicamentos = async (req, res) => {
    try {
        const medicamentos = await Medicamento.findAll();
        res.json(medicamentos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al listar medicamentos', error: error.message });
    }
};

const actualizarMedicamento = async (req, res) => {
    try {
        const { id } = req.params;
        const [actualizado] = await Medicamento.update(req.body, { where: { CodMedicamento: id } });
        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Medicamento no encontrado' });
        }
        res.json({ mensaje: 'Medicamento actualizado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar medicamento', error: error.message });
    }
};

const eliminarMedicamento = async (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = await Medicamento.destroy({ where: { CodMedicamento: id } });
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Medicamento no encontrado' });
        }
        res.json({ mensaje: 'Medicamento eliminado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar medicamento', error: error.message });
    }
};

module.exports = {
    crearMedicamento,
    listarMedicamentos,
    actualizarMedicamento,
    eliminarMedicamento
};