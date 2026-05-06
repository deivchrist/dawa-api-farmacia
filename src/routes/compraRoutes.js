const express = require('express');
const router = express.Router();
const { registrarCompra } = require('../controllers/compraController');
const { verificarToken, verificarRol } = require('../middlewares/authMiddleware');

router.post('/', verificarToken, verificarRol(['ADMIN', 'ALMACEN']), registrarCompra);

module.exports = router;