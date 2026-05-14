const mongoose = require('mongoose')

const contactosSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'Teclea el nombre']
    },
    apellido: {
        type: String,
        required: [true, 'Teclea el apellido']
    },
    telefono: {
        type: String,
        required: [true, 'Teclea el telefono']
    },
    email: {
        type: String,
        required: [true, 'Teclea el email']
    },
    direccion: {
        type: String
    },
    categoria: {
        type: String,
        required: [true, 'Teclea la categoria'],
        enum: ['familia', 'trabajo', 'amigo']
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('Contacto', contactosSchema)
