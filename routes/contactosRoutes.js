const express = require('express')
const router = express.Router()
const {
    getContactos,
    getContactoById,
    addContacto,
    updateContacto,
    deleteContacto
} = require('../controllers/contactosController')

router.get('/', getContactos)
router.get('/:id', getContactoById)
router.post('/', addContacto)
router.put('/:id', updateContacto)
router.delete('/:id', deleteContacto)

module.exports = router
