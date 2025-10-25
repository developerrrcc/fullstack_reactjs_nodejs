import express, { Router} from 'express'

import {
    obtenerClientes,
    obtenerClienteId,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from '../controllers/clientesController.js';

const router = Router();

router.get('/', obtenerClientes);
router.post('/', crearCliente);
router.put('/:id', actualizarCliente);
router.get('/:id', obtenerClienteId);
router.delete('/:id', eliminarCliente);

export default router;