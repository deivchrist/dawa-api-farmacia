const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configuramos la conexión leyendo las variables de nuestro archivo .env
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql', // Le decimos a Sequelize que use MySQL
        logging: false, // Ponemos false para que no llene la consola de mensajes SQL
    }
);

module.exports = sequelize;