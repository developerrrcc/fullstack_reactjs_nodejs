import express, {Router} from 'express';

import {
    obetnerProductos,
    obtenerProductoId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from '../controllers/productosController.js';

const router = Router();

router.get('/', obetnerProductos);
router.get('/:id', obtenerProductoId);
router.post('/', crearProducto);
router.put('/:id', actualizarProducto)
router.delete('/:id',eliminarProducto)

export default router;
