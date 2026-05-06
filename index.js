require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./src/models/index');
const authRoutes = require('./src/routes/authRoutes');
const medicamentoRoutes = require('./src/routes/medicamentoRoutes');
const compraRoutes = require('./src/routes/compraRoutes');
const ventaRoutes = require('./src/routes/ventaRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/medicamentos', medicamentoRoutes);
app.use('/api/compras', compraRoutes);
app.use('/api/ventas', ventaRoutes);

app.get('/', (req, res) => {
    res.json({ mensaje: '¡API de Farmacia funcionando correctamente!' });
});

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    try {
        await sequelize.authenticate();
        console.log('¡Conexión a la base de datos MySQL establecida con éxito!');
        
        await sequelize.sync({ alter: true });
        console.log('Modelos sincronizados con la base de datos.');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error('No se pudo conectar a la base de datos:', error);
    }
};

iniciarServidor();