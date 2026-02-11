const Usuario = require("../../models/usuarios.model");

exports.Register = async (req, res) => {
  const { email } = req.body;
  try {
    const nuevoUsuario = new Usuario(req.body);
    nuevoUsuario.role = "user"
    //define por defecto el tipo de usuario que en este caso es user normal
    if (req.file) {
      nuevoUsuario.image = req.file.path

    }
    else {
      nuevoUsuario.image = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
    }
    const EmailExist = await Usuario.findOne({ email });
    if (EmailExist) {
      return res.status(400).json({ message: "Este Usuario ya existe" });
    }
    const UsuarioGuardado = await nuevoUsuario.save();//Guardamos el usuario
    UsuarioGuardado.password = undefined;//La contraseña no se muestra
    //Para que no aparezca a la hora de registrarse
    return res.status(200).json({
      message: "Usuario registrado con éxito",
      Usuario: UsuarioGuardado
    })
  } catch (err) {
    res.status(500).json({ message: "No se ha podido registar el usuario", error: err.message })

  }
}
