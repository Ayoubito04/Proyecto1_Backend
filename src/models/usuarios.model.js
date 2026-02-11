const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bycrypt = require("bcryptjs");

const UsuariosSchema = new Schema({


    nombre: {
        type: String,
        required: true,
        minlength: [3, "El mínimo de carcateres requridos son de 3 "]

    },
    apellido: {
        type: String,
        required: true,
        minlength: [4, "El mínimo de caracteres requeridos son de 4 "]
    },
    email: {
        type: String,
        required: true,
        minlength: [8, "El mínimo número de carcteres requeridos son de 8"]
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "El mínimo número de caracteres requridos son de 8"]
    },
    peliculas: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Peliculas"
    }],
    image: {
        type: String,
        required: false
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    }
},
    {
        timestamps: true,
        versionKey: false,
        collection: "usuarios",
        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                ret.id = ret._id;
                //Creamos un id y lo devolvemos para mostrar el id
                return ret;
            }
        },
        toObject: { virtuals: true }
    }
)
UsuariosSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }
    const salt = await bycrypt.genSalt(10);
    this.password = await bycrypt.hash(this.password, salt);
});



module.exports = mongoose.model("Usuarios", UsuariosSchema);
