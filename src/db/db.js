const mongoose = require("mongoose");

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.Ruta_URL);
        console.log("✅ ¡Conectado a MongoDB Atlas exitosamente!");
    } catch (error) {
        console.error("❌ Error de conexión a la DB:", error.message);
        process.exit(1);
    }
};


module.exports = conectarDB;