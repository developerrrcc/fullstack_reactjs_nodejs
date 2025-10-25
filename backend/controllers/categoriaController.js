
import { 
    obtenerCategoriasModel,
    obtenerCategoriaIdModel,
    crearCategoriaModel,
    actualizarCategoriaModel,
    eliminarCategoriaModel,
    contarCategoriasModel 
} from "../model/CategoriasModel.js";

export const obtenerCategorias = (req, res) => {
    // Leer query params page y limit
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    // Primero contamos total de registros
    contarCategoriasModel((err, total) => {
        if (err) {
            console.log("Error al contar categorías: ", err);
            return res.status(500).json({ error: "Error en el servidor" });
        }

        // Obtenemos los datos paginados
        obtenerCategoriasModel(limit, offset, (err, data) => {
            if (err) {
                console.log("Error al obtener las categorías: ", err);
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
        });
    });
};


export const obtenerCategoriaId = (req, res) => {
    const { id } = req.params;
    obtenerCategoriaIdModel(id, (err, resultado) => {
        if(err) return res.status(500).json(err);
        res.json(resultado);
    });
}

export const crearCategoria = (req, res) => {

    const {nombre, estado} = req.body;
    if(!nombre) return res.status(400).json({error: "El Nombre es Obligatorio"});
    
    crearCategoriaModel(nombre,estado, (err, data) => {
        if(err) return res.status(500).json({error: "Error al crear la categoría"});
        res.status(200).json({"msg": "Categoría creada exitosamente", data})
    })

};

export const actualizarCategoria = (req, res) => {
    const { id } = req.params;
    const { nombre, estado } = req.body;

    if(!nombre || !estado) return res.status(400).json({error: "El nombre y estado son obligatorio"});

    actualizarCategoriaModel(id, nombre, estado, (err, result) => {
        if(err) return res.status(500).json({error: "Error al actualizarlo", err});
        res.status(200).json({"msg": "Categoría actualizada correctamente"});
    })
}

export const eliminarCategoria = (req, res) => {
    const { id } = req.params;
    eliminarCategoriaModel(id, (err, resultado) => {
        if(err) return res.status(500).json({error: "Error al eliminar"});
        res.status(200).json({"msg": "Categoría eliminada"})
    })
}
