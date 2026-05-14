const asyncHandler = require('express-async-handler')
const Contacto = require('../models/contactosModel')

const getContactos = asyncHandler(async (req, res) => {
    const contactos = await Contacto.find()
    res.status(200).json(contactos)
})

const getContactoById = asyncHandler(async (req, res) => {
    const contacto = await Contacto.findById(req.params.id)

    if (!contacto) {
        res.status(404)
        throw new Error('Contacto no encontrado')
    }

    res.status(200).json(contacto)
})

const addContacto = asyncHandler(async (req, res) => {
    if (!req.body.nombre) {
        res.status(400)
        throw new Error('Teclea el nombre')
    }

    if (!req.body.apellido) {
        res.status(400)
        throw new Error('Teclea el apellido')
    }

    if (!req.body.telefono) {
        res.status(400)
        throw new Error('Teclea el telefono')
    }

    if (!req.body.email) {
        res.status(400)
        throw new Error('Teclea el email')
    }

    if (!req.body.categoria) {
        res.status(400)
        throw new Error('Teclea la categoria')
    }

    const contacto = await Contacto.create({
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        telefono: req.body.telefono,
        email: req.body.email,
        direccion: req.body.direccion,
        categoria: req.body.categoria
    })

    if (contacto) {
        res.status(201).json(contacto)
    } else {
        res.status(400)
        throw new Error('Error al crear el contacto')
    }
})

const updateContacto = asyncHandler(async (req, res) => {
    const contacto = await Contacto.findById(req.params.id)

    if (!contacto) {
        res.status(404)
        throw new Error('Contacto no encontrado')
    }

    const contactoActualizado = await Contacto.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )

    res.status(200).json(contactoActualizado)
})

const deleteContacto = asyncHandler(async (req, res) => {
    const contacto = await Contacto.findById(req.params.id)

    if (!contacto) {
        res.status(404)
        throw new Error('Contacto no encontrado')
    }

    await Contacto.deleteOne(contacto)
    res.status(200).json({ mensaje: 'Contacto eliminado correctamente', id: req.params.id })
})

module.exports = {
    getContactos,
    getContactoById,
    addContacto,
    updateContacto,
    deleteContacto
}
