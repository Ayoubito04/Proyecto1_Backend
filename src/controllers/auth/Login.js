//Aquí meteremos el Login y el registro dentro de la carpeta auth
const Usuarios = require("../../models/usuarios.model");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../../utils/jwt")
//Una vez tengamos esto,ahora tocaría implementar el registroy el login de usuarios

exports.Login = async (req, res) => {

  try {
    //Ahora toca crear el login
    const { email, password } = req.body;
    //Nos logeamos mediante un email y contraseña
    const User = await Usuarios.findOne({ email });
    if (!User) {
      return res.status(404).json({ message: "No se ha encontrado ningun usuario con ese correo electronico o contraseña" })
    }
    else {
      const ValidPassword = await bcrypt.compare(password, User.password);
      if (!ValidPassword) {
        return
        res.status(404).json({ message: "La contraseña es incorrecta,intentelo de nuevo" })
      }
      //Una vez se haya validado el correo y la contraseña,ahora toca generar el token de bienvenida
      const token = generateToken(User._id, User.email);
      return res.status(200).json({
        message: "Bienvenido Usuario",
        token: token,
        user: {
          id: User._id,
          nombre: User.nombre,
          apellido: User.apellido
        }

      })
    }

  } catch (err) {
    res.status(500).json({ message: "Error al inciar sesión,intentelo después", error: err.message })
  }

}