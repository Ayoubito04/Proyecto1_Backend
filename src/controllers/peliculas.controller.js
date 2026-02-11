const peliculas = require("../models/peliculas.model");
const Usuario = require("../models/usuarios.model");



exports.getAllPeliculas = async (req, res) => {
  //Aquí vamos a implementar la lógica para obtener todas las peliculas
  try {
    const listaPeliculas = await peliculas.find();
    if (!listaPeliculas || listaPeliculas.length === 0) {
      res.status(404).json({ message: "No se encontro ninguna pelicula" })
    }

    else {
      res.status(200).json(listaPeliculas);
    }

  } catch (err) {
    res.status(500).json({
      message: "Error al obtener peliculas",
      error: err.message
    })
  }
}
exports.getPeliculasById = async (req, res) => {
  try {
    const getPeliculasById = await peliculas.findById(req.params.id);
    if (!getPeliculasById || getPeliculasById.length === 0) {
      res.status(404).json({ message: "No se encontro ninguna pelicula" })
    }
    else {
      res.status(200).json(getPeliculasById);
    }

  }
  catch (err) {
    res.status(500).json({
      message: "Error al obtener pelicula",
      error: err.message
    })
  }
}
exports.CreatePeliculas = async (req, res) => {
  try {
    const nuevaPelicula = new peliculas(req.body);
    if (req.file) {
      nuevaPelicula.Portada = req.file.path;
    }
    else {
      nuevaPelicula.Portada = "";
    }
    const peliculaGuardada = await nuevaPelicula.save();
    //Vinculamos peliculas con el usuario
    const userId = await Usuario.findById(req.user.id);
    if (!userId) {
      res.status(404).json({ message: "No se encontro el usuario" })
    }
    else {
      userId.peliculas.push(peliculaGuardada._id);
      await userId.save();
      res.status(200).json({ message: "Peliculsa creada correctamente", peliculaGuardada })
    }

  }
  catch (err) {
    res.status(500).json({
      message: "Error al crear pelicula",
      error: err.message
    })
  }
}
exports.UpdatePeliculas = async (req, res) => {
  try {
    const actualizarPelicula = await peliculas.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizarPelicula) {
      res.status(404).json({ message: "No se encontro la pelicula" })
    }
    else {
      res.status(200).json({ message: "Pelicula actualizada correctamente", actualizarPelicula })
    }
  } catch (err) {
    res.status(500).json({
      message: "Error al actualizar pelicula",
      error: err.message
    })
  }
}
exports.DeletePeliculas = async (req, res) => {
  try {
    const eliminarPelicula = await peliculas.findByIdAndDelete(req.params.id);
    if (!eliminarPelicula) {
      res.status(404).json({ message: "No se encontro la pelicula" })
    }
    else {
      res.status(200).json({ message: "Pelicula eliminada correctamente", eliminarPelicula })
    }
  }
  catch (err) {
    res.status(500).json({
      message: "Error al eliminar pelicula",
      error: err.message
    })
  }
}
exports.DeleteAllMovies = async (req, res) => {
  try {
    const DeleteAllMovies = await peliculas.deleteMany();
    //Esto borrará todas las peliculas
    if (!DeleteAllMovies) {
      res.status(404).json({ message: "No se ha podido eliminar todas " })
      //Borraremos todas las peliculas,cosa que solo podrá hacer el administrador sin limite
    }
    else {
      res.status(200).json({ messagae: "Pelicula eliminada correctamente" })
    }
  } catch (err) {
    res.status(500).json({ message: "Error al intentar borrar todas las peliculas" })
  }
}
