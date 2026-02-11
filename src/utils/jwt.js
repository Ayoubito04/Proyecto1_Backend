//Esto servirá para poder generar un token a la hora de inciar sesión
const jwt = require("jsonwebtoken");
const generateToken = (id, email) => {
     return jwt.sign({ id, email }, process.env.JWT_secret_key || "default_secret", { expiresIn: "7d" });


}
module.exports = { generateToken };