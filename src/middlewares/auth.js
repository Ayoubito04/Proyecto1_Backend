//Aquí gestionaremos losa roles del usuario
const jwt = require("jsonwebtoken");
const Usuario = require("../models/usuarios.model");

const isAuth = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Token no proporcionado" });
        }
        
        const decoded = jwt.verify(token, process.env.JWT_secret_key);
        const user = await Usuario.findById(decoded.id);
        
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        
        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Token inválido" });
    }
};

const isAdmin=async(req,res,next)=>{
    try{
        if(req.user.role && req.user.role==="admin"){
            next(); //Si es admin,continua con la siguiente función
        }
        else{
            return res.status(403).json({message:"Acceso denegado, no eres administrador"})
        }
    }catch(err){
        return res.status(500).json({message:"Error en el servidor"})
    }
}
module.exports={isAuth, isAdmin};

