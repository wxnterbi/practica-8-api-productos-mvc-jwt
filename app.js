require('dotenv').config()

const express = require('express')
const conectarDB = require('./config/db')

const productoRoutes = require('./routes/productoRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(express.json())

// Rutas
app.use('/productos', productoRoutes)
app.use('/auth', authRoutes)

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' })
})

// Iniciar el servidor y conectar a la base de datos
conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Corriendo en el puerto: http://localhost:${PORT}`)
  })
})