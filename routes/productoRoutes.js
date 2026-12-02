const express = require('express')
const router = express.Router()

const verificarToken = require('../middlewares/auth')

const {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/productoController')

//Get - Listar todos los productos (publico)
router.get('/', listarProductos)

//Get - Obtener un producto por ID (publico)
router.get('/:id', obtenerProducto)

//Post - Crear un nuevo producto (requiere autenticación)
router.post('/', verificarToken, crearProducto)

//Put - Actualizar un producto
router.put('/:id', verificarToken, actualizarProducto)

//Delete - Eliminar un producto (requiere autenticación)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
