require('dotenv').config();

module.exports = {
  development: {
    // Міняємо DB_USERNAME на DB_USER, щоб збігалося з твоїм .env
    username: process.env.DB_USER || 'postgres', 
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'twich_clone',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
  }
};