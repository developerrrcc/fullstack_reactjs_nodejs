import {
    obtenerProductosModel,
    obtenerProductoIDModel,
    crearProductoModel,
    actualizarProductoModel,
    eliminarProductoModel,
    contarProductosModel
} from '../model/ProductosModel.js';

/**Obtener un solo producto */

export const obtenerProductoId = (req, res) => {
    const { id } = req.params;
    obtenerProductoIDModel(id, (err, data) => {
        if(err) return res.status(500).json ({error: "Error en el servidor"});
        res.status(200).json({"msg": "Producto encontrado", "data":data})
    })
}

export const obetnerProductos = (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    contarProductosModel((err, total) => {
        if(err) {
            console.log('Error al contar productos', err);
            return res.status(500).json({error:"Error en el servidor"});
        }

        obtenerProductosModel(limit, offset, (err, data) => {
            if (err) {
                console.error("Error al obtener productos:", err);
                return res.status(500).json({ error: "Error en el servidor" });
            }

             res.json({
                data,
                pagination: {
                total,
                page,
                totalPages: Math.ceil(total / limit),
                limit
                }
            });
        })
    })
   

}

export const crearProducto = (req, res) => {

    const {
        nombre,
        idcategoria,
        stockminimo,
        stocktotal,
        preciocompra,
        precioventa
    } = req.body;

    if(
        !nombre || 
        !idcategoria ||
        !stockminimo ||
        !stocktotal ||
        !preciocompra ||
        !precioventa
    ) {

        return res.status(500).json({error:"Los campos no pueden ir vacíos"});

    }

    crearProductoModel(nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa, (err, data) => {
        if(err) {
            return res.status(500).json({error: "Error al crear el producto", err})
        }
        res.status(200).json({"msg": "Producto creado", "data":data})   
    })

}

/**
 * actualizar producto
 */

export const actualizarProducto = (req, res) => {
    const { id } = req.params;

    const {
        nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa
    } = req.body;

    //validamos
    if(
        !nombre || 
        !idcategoria ||
        !stockminimo ||
        !stocktotal ||
        !preciocompra ||
        !precioventa
    ) {

        return res.status(500).json({error:"Los campos no pueden ir vacíos"});

    }

    actualizarProductoModel(id, nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa, (err, data) => {
        if(err) {
            return res.status(500).json({error:"Error al actualizar"});
        }

        res.status(200).json({"msg": "Producto actualizado", "data": data})
    })
}

/**Eliminar producto */

export const eliminarProducto = (req, res) => {
    const { id } = req.params;
    eliminarProductoModel(id, (err, data) => {
        if(err) {
            return res.status(500).json({erro: "Error al eliminar"});
        }
        res.status(200).json({"msg": "Producto eliminado", "data": data})
    })
}