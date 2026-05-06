const express = require('express');
const router = express.Router();
const { registrarVenta } = require('../controllers/ventaController');
const { verificarToken, verificarRol } = require('../middlewares/authMiddleware');

router.post('/', verificarToken, verificarRol(['ADMIN', 'VENDEDOR']), registrarVenta);

module.exports = router;