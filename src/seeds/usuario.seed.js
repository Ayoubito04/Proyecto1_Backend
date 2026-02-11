//Dentro de este fichero creamos el admin
const dotenv = require("dotenv");

const mongoose = require("mongoose");//Para poder acceder a la base de datos
const Usuario = require("../models/usuarios.model");//Necesitamos el modelo de usuarios para poder crear el administrador
dotenv.config();
const adminUser = {
    nombre: "Admin",
    apellido: "Admin",
    email: "admin@admin.com",
    role: "admin",
    password: "admin1234"
}
//Una vez que nosotros hayamos creado el admin,lo tendremos que implementar una vez que se ejecute el programa

const seedAdmin = async () => {
    try {
        //Ahora vamos a conectar con el administrador,para verficar que se haya creado
        //Primero conectamos con la base de datos
        await mongoose.connect(process.env.Ruta_URL);
        const adminExistente = await Usuario.findOne({ email: adminUser.email });
        if (adminExistente) {
            console.log("El administrador ya existe");
            return;
        }
        const nuevoAdmin = new Usuario(adminUser);
        await nuevoAdmin.save();
        console.log("Administrador creado exitosamente");
    }
    catch (err) {
        console.log("Error al crear el administrador", err);
    }
}

seedAdmin();
//Con esto vamos a crear el administrador
//Ahora vamos a la terminal y ejecutamos el comando node src/seeds/usuario.seed.js
