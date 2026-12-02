const Usuario = require('../models/Usuario')
const jwt = require('jsonwebtoken')

// Registrar un usuario
const registrarUsuario = async (req, res) => {
  try {
    const { nombre, email, password } = req.body

    // Validar los campos
    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Todos los campos son requeridos' })
    }

    // Verificar si el usuario ya existe
    const usuarioExistente = await Usuario.findOne({ email })
    if (usuarioExistente) {
      return res.status(409).json({ mensaje: 'El correo ya está registrado' })
    }

    // Crear el usuario
    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      password
    })

    res.status(201).json({
      mensaje: 'Usuario registrado',
      usuario: {
        _id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email
      }
    })
  } catch (error) {
    console.error('Error al registrar el usuario:', error)
    res.status(500).json({ mensaje: 'Error al registrar el usuario' })
  }
}

// Iniciar sesión
const iniciarSesion = async (req, res) => {
  try {
    const { email, password } = req.body

    // Validar los campos
    if (!email || !password) {
      return res.status(400).json({ mensaje: 'El correo y la contraseña son requeridos' })
    }

    // Buscar el usuario
    const usuario = await Usuario.findOne({ email }).select('+password')
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    // Verificar la contraseña
    const passwordCorrecta = await usuario.compararPassword(password)
    if (!passwordCorrecta) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    // Crear el token
    const token = jwt.sign(
      { id: usuario._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    )

    res.status(200).json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ mensaje: 'Error al iniciar sesión' })
  }
}

module.exports = { registrarUsuario, iniciarSesion }