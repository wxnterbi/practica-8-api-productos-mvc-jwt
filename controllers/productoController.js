const Producto = require('../models/Producto')

// Listar todos los productos
const listarProductos = async (req, res) => {
  try {
    const productos = await Producto.find()
    res.json(productos)
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los productos' })
  }
}

// Obtener un producto por ID
const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json(producto)
  } catch (error) {
    res.status(400).json({ mensaje: 'ID de producto inválido' })
  }
}

// Crear un nuevo producto
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body

    if (!nombre || !descripcion || precio === undefined || precio === '') {
      return res.status(400).json({ mensaje: 'Todos los campos son requeridos' })
    }

    if (isNaN(precio) || Number(precio) < 0) {
      return res.status(400).json({ mensaje: 'El precio debe ser un número válido y no negativo' })
    }

    const nuevoProducto = await Producto.create({ nombre, descripcion, precio })
    res.status(201).json({ mensaje: 'Producto añadido correctamente', resultado: nuevoProducto })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el producto' })
  }
}

// Actualizar un producto
const actualizarProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body

    if (!nombre || !descripcion || precio === undefined || precio === '') {
      return res.status(400).json({ mensaje: 'Todos los campos son requeridos' })
    }

    if (isNaN(precio) || Number(precio) < 0) {
      return res.status(400).json({ mensaje: 'El precio debe ser un número válido y no negativo' })
    }

    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, descripcion, precio },
      { new: true, runValidators: true }
    )

    if (!productoActualizado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.status(200).json({ mensaje: 'Producto actualizado', resultado: productoActualizado })
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el producto o ID de producto inválido' })
  }
}

// Eliminar un producto
const eliminarProducto = async (req, res) => {
  try {
    const productoEliminado = await Producto.findByIdAndDelete(req.params.id)
    if (!productoEliminado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.status(200).json({ mensaje: 'Producto eliminado', resultado: productoEliminado })
  } catch (error) {
    res.status(400).json({ mensaje: 'ID de producto inválido' })
  }
}

module.exports = {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
}