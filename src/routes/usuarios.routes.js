

const express = require("express");
const router = express.Router();
const Usuario = require("../controllers/usuario.controller");
const upload = require("../middlewares/uploads");
const { isAuth, isAdmin } = require("../middlewares/auth");
const { Login } = require("../controllers/auth/Login");
const { Register } = require("../controllers/auth/Register");


router.post("/auth/register", upload.single("image"), Register);//Aquí vendrá el registro de usuarios
router.post("/auth/login", Login);//Enytramos en la ruta de login,donde el usuario se va a logear
router.get("/",isAuth,isAdmin, Usuario.getAllUsuarios);//El administrador es el único que puede ver todos los usuarios
router.get("/:id",isAuth, Usuario.getUsuariosById);//Obtener usuario por id
router.put("/:id",isAuth, upload.single("image"), Usuario.UpdateUsuarios);//actualizar usuario con imagenes
router.delete("/:id",isAuth, Usuario.DeleteUsuario);//Eliminar usuario y se consulta por el id,pero también vamos a eliminar la imagen del usuario
router.patch("/make-admin/:id",isAuth,isAdmin,Usuario.MakeAdmin);//Solo el admin es el único que puede hacer a otro usuario admin


module.exports = router;//Lo exportamos