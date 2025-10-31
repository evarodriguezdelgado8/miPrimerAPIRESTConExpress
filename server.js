// Importar el módulo de Express
import express from "express";

// Crear una instancia de la aplicación Express
const app = express();

// Middleware para poder procesar datos en formato JSON
app.use(express.json());

// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
  res.send("🚀 Servidor Express funcionando correctamente");
});

// Definir una ruta básica (endpoint) de prueba
app.get("/usuarios", (req, res) => {
  res.send("Usuarios: 1,2,3,4,5");
});

// Definir el puerto donde escuchará el servidor
const PORT = 3000;

// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
  console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});
