const colors = require('colors')
const express = require('express')
const path = require('path')
const dotenv = require('dotenv').config()
const cors = require('cors')
const connectDB = require('./config/db')
const { errorHandler } = require('./middleware/errorMiddleware')

const port = process.env.PORT || 5000

connectDB()

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use(express.static(path.join(__dirname, '..', 'public')))

app.use('/api/contactos', require('./routes/contactosRoutes'))

app.use(errorHandler)

app.listen(port, () => console.log(`Server running on port ${port}`.yellow.bold))
