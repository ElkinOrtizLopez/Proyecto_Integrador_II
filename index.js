// index.js
const dotenv = require('dotenv');
const admin = require('firebase-admin');
const express = require('express');

// Importar el módulo de conexión a la BD
const db = require('./dataBase'); // <--- AÑADIDO

// Cargar variables de entorno
dotenv.config();
// ... [CÓDIGO DE INICIALIZACIÓN DE FIREBASE ADMIN SDK] ...
// Obtener la ruta del archivo JSON desde las variables de entorno
const serviceAccount = require(process.env.FIREBASE_SERVICE_ACCOUNT_PATH);

// Inicializar Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
app.use(express.json());

// 1. RUTA DE PRUEBA: Responde a la URL raíz (http://localhost:3000/)
app.get('/', (req, res) => {
    res.send('<h1>Bienvenido al Backend de Citas Médicas</h1><p>El servidor está funcionando correctamente.</p>');
});

// 2. RUTA DE PRUEBA: Conexión a PostgreSQL
app.get('/api/db-status', async (req, res) => {
    try {
        // Ejecuta una consulta simple para verificar la conexión
        const result = await db.query('SELECT NOW() as current_time');
        
        res.status(200).json({
            message: "Conexión a PostgreSQL exitosa",
            status: "OK",
            dbTime: result.rows[0].current_time
        });
    } catch (error) {
        // Si hay un error, lo enviamos al cliente
        res.status(500).json({
            message: "Error de conexión a PostgreSQL",
            error: error.message
        });
    }
});

// 3. RUTA DE PRUEBA: Conexión con Firebase
app.get('/test-auth', async (req, res) => {
// ... [MANTIENE EL CÓDIGO ANTERIOR] ...
    try {
        // Ejemplo: Obtener el primer usuario (solo para probar la conexión)
        const userList = await admin.auth().listUsers(1);
        res.status(200).json({ 
            message: "Conexión con Firebase Admin exitosa. Usuario de ejemplo:", 
            user: userList.users[0] 
        });
    } catch (error) {
        res.status(500).send("Error al conectar con Firebase: " + error.message);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
  // Llama a la función de prueba para verificar la conexión a la BD al iniciar
  db.testConnection(); // <--- AÑADIDO
});