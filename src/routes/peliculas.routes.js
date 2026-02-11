 const express=require("express");
 const router=express.Router();
 const Peliculas=require("../controllers/peliculas.controller"); 
 const upload=require("../middlewares/uploads");
 const {isAuth,isAdmin}=require("../middlewares/auth");

 //Esto es porque dentro de peliculas se va requrir las fotos de las portadas
 //Tenemos todo lo necesario para las rutas
 router.get("/",upload.single("Portada"),Peliculas.getAllPeliculas);
 router.post("/",isAuth,upload.single("Portada"),Peliculas.CreatePeliculas);//Solo puedes crear peliculas en el caso de que estes registrado
 router.delete("/:id",isAuth,Peliculas.DeletePeliculas);//Solo puedes borrar peliculas en el caso de que estes registrado
 router.put("/:id",isAuth,upload.single("Portada"),Peliculas.UpdatePeliculas);//Solo puedes actualizar peliculas en el caso de que estes registrado
 router.delete("/",isAuth,isAdmin,Peliculas.DeleteAllMovies);//Solo el admin puede borrar todas las peliculas

 module.exports=router;
