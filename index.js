require('dotenv').config();
const express = require("express");
const conectarDB = require("./src/db/db"); // Importa la conexión a MongoDB
const usuariosRoutes = require("./src/routes/usuarios.routes"); // Importa tus rutas
const peliculasRoutes = require("./src/routes/peliculas.routes");

const app = express();
const port = process.env.PORT || 3000;

// 1. Middleware para recibir JSON y form-data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Conexión a la Base de Datos
conectarDB();
app.get("/", (req, res) => {
    res.send("¡Bienvenido a la API de Usuarios y Películas!");
});
// 3. Vincular las rutas de usuario
// Esto hace que todas las rutas que definiste empiecen por /api/usuarios
app.use("/api/usuarios", usuariosRoutes);

// 4. Vincular las rutas de películas
app.use("/api/peliculas", peliculasRoutes);
//Escuchamos el servidor
app.listen(port, () => {
    console.log(`🚀 Servidor listo en http://localhost:${port}`);
});