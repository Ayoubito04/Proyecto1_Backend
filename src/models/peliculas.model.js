const mongoose=require("mongoose");
const schema=mongoose.Schema;

const PeliculasSchema=new schema({
    titulo:{
        type:String,
        required:true
    },
    genero:{
         type:String,
        required:true,
        enum:[
            "Terror","Comedia",
            "Acción","Aventuras",
            "Suspense","Ciencia ficción",
            "Misterio","Fantasia","Documental",
            "Otro"
        ],
    
    },
    duracion:{
        type:String,
        required:true
    },
    director:{
        type:String,
        required:true
    },
    año:{
        type:Number,
        required:true
    },
   Portada:{
          type:String,
          required:false
          
             
    }
},
{timestamps:true,
    versionKey:false,
    collection:"peliculas"
}
);
module.exports=mongoose.model("Peliculas",PeliculasSchema)
