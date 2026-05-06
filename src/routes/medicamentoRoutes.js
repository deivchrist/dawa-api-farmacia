const express = require('express');
const router = express.Router();
const { crearMedicamento, listarMedicamentos, actualizarMedicamento, eliminarMedicamento } = require('../controllers/medicamentoController');
const { verificarToken, verificarRol } = require('../middlewares/authMiddleware');

router.get('/', verificarToken, listarMedicamentos);
router.post('/', verificarToken, verificarRol(['ADMIN', 'ALMACEN']), crearMedicamento);
router.put('/:id', verificarToken, verificarRol(['ADMIN', 'ALMACEN']), actualizarMedicamento);
router.delete('/:id', verificarToken, verificarRol(['ADMIN']), eliminarMedicamento);

module.exports = router;