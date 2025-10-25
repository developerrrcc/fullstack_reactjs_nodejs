import  express, {Router} from 'express'
import {
    obtenerCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria,
    obtenerCategoriaId
} from '../controllers/categoriaController.js';

const router = Router();

router.get('/', obtenerCategorias);
router.post('/', crearCategoria);
router.put('/:id', actualizarCategoria)
router.delete('/:id', eliminarCategoria);
router.get('/:id', obtenerCategoriaId);

export default router;