const Usuario = require("../models/usuarios.model");
const cloudinary = require("cloudinary").v2;
const bcrypt = require("bcryptjs");

// Obtener todos los usuarios
exports.getAllUsuarios = async (req, res) => {
   try {
      const listaUsuarios = await Usuario.find();
      if (!listaUsuarios || listaUsuarios.length == 0) {
         res.status(404).json({ message: "No se encontro ningun usuario" })
      }
      else {
         res.status(200).json(listaUsuarios)
      }
   } catch (err) {
      res.status(500).json({
         message: "Error al obtener usuarios",
         error: err.message
      })
   }
}

// Obtener usuario por ID
exports.getUsuariosById = async (req, res) => {
   try {
      const getUsuariosById = await Usuario.findById(req.params.id);
      //Obtenemos el usuario por su id
      //Después hacemos una verificación mediante un if
      if (!getUsuariosById || getUsuariosById.length === 0) {
         res.status(404).json({
            message: "Node ha encontrado ningun usuario"

         })
      }
      else {
         res.status(200).json(getUsuariosById)
      }
   } catch (err) {
      //Mediante el catch,vamos a verificar que no haya error del tipo 500
      res.status(500).json({
         message: "Error al obtener usuario",
         error: err.message
      })
   }
};

// Crear usuario
exports.CreateUsuarios = async (req, res) => {
   try {
      const nuevoUsuario = new Usuario(req.body)
      if (req.file) {
         nuevoUsuario.imagen = req.file.path;
         //Si existe una imagen la guarda en Cloudinary
      }
      else {
         nuevoUsuario.image = ""
      }
      const usuarioGuardado = await nuevoUsuario.save();
      res.status(201).json(usuarioGuardado);
      if (!usuarioGuardado) {
         res.status(400).json({ message: "No se pudo crear el usuario" })
      }
   } catch (err) {
      res.status(500).json({
         message: "Error al crear usuario",
         error: err.message
      })
   }
}



// Eliminar usuario
exports.DeleteUsuario = async (req, res) => {
   //Ahora vamos a eliminar nuestros usuarios
   try {
      // Requisito: Un usuario solo puede borrar su cuenta o debe ser admin
      if (req.user.role !== "admin" && req.user._id.toString() !== req.params.id) {
         return res.status(403).json({ message: "No tienes permiso para borrar este usuario" });
      }

      const eliminarUsuario = await Usuario.findByIdAndDelete(req.params.id);
      if (!eliminarUsuario) {
         res.status(404).json({ message: "No se encontro el usuario" })
      }
      else {
         if (eliminarUsuario.image) {
            // Corregimos la llamada a Cloudinary (estaba repetido v2 y el campo era incorrecto)
            const publicId = eliminarUsuario.image.split('/').pop().split('.')[0];
            await cloudinary.uploader.destroy(publicId);
         }
         res.status(200).json({ message: "Usuario eliminado correctamente", eliminarUsuario })
      }
   } catch (err) {
      res.status(500).json({
         message: "Error al eliminar usuario",
         error: err.message
      })
   }
}

exports.UpdateUsuarios = async (req, res) => {
   try {

      const actualizarUsuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!actualizarUsuario) {
         res.status(404).json({ message: "No se encontro el usuario" })
      }
      else {
         res.status(200).json(actualizarUsuario)

      }
   } catch (err) {
      res.status(500).json({
         message: "Error al actualizar usuario",
         error: err.message
      })
   }
}
exports.DeleteAllUsuarios = async (req, res) => {
   try {
      if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Accion no permitida" })
      }
      else {
         const eliminarUsuarios = await Usuario.deleteMany();
         res.status(200).json({ message: "Todos los usuarios han sido eliminados", eliminarUsuarios })

      }


   } catch (err) {
      res.status(500).json({ message: "Error al eliminar usuarios", });
   }
}
exports.MakeAdmin = async (req, res) => {
   try {
      const { id } = req.params;
      const usuario = await Usuario.findByIdAndUpdate(id, { role: "admin" }, { new: true });
      if (!usuario) {
         res.status(404).json({ message: "No se encontro el usuario" })
      }
      else {
         res.status(200).json({ message: "Usuario actualizado a admin correctamente", usuario })
      }

   } catch (err) {
      res.status(500).json({
         message: "Error al actualizar usuario a admin",
         error: err.message
      })
   }
}