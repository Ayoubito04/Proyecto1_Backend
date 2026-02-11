//Aquí vamos a implementar la configuración para poder subir imagenes
//usando multer y cloudinary
const multer=require("multer");
const CloudinaryStorage = require("multer-storage-cloudinary");

const cloudinary=require("cloudinary").v2;
//Configuración de Cloudinary Storage para multe
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});
const storage=new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
         folder:"Imagenes",
         allowed_formats:["jpg","png","jpeg","gif"]

    }
    //Una vez que hayamos definido el amacenamiento, podemos crear el middleware de multer

});
const upload=multer({storage:storage});
module.exports=upload;
//Exportamos los params y el middleware
