// dataBase.js
const { Pool } = require('pg');
const dotenv = require('dotenv');

// Cargar las variables de entorno (para el usuario, contraseña, etc.)
dotenv.config();

// Configuración del pool de conexiones
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Exporta una función para ejecutar consultas
module.exports = {
  // Función para ejecutar cualquier consulta SQL
  query: (text, params) => pool.query(text, params),
  
  // Función de utilidad para cerrar el pool (útil al apagar el servidor)
  end: () => pool.end(),
  
  // Función para probar la conexión
  testConnection: async () => {
    try {
      // Intenta obtener un cliente del pool y ejecutar una consulta simple
      await pool.query('SELECT 1');
      console.log('✅ Conexión exitosa a PostgreSQL: citas');
      return true;
    } catch (error) {
      console.error('❌ Error al conectar a PostgreSQL:', error.message);
      return false;
    }
  }
};
