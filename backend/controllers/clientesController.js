import { 
    obtenerClientesModel,
    obtenerClienteIdModel,
    crearClienteModel,
    actualizarClienteModel,
    eliminarClienteModel
} from "../model/ClientesModel.js";

export const obtenerClienteId = (req, res) => {
    const {id} = req.params;
    obtenerClienteIdModel(id, (err, resultado) => {
        if(err) return res.status(500).json({err: "Error en el servidor"});
        res.json({"msg": "cliente encontrado", "data": resultado});
    })
}

export const obtenerClientes = (req, res) => {
    obtenerClientesModel((err, data) => {
        if(err){
            console.log('Error al obtener los clientes', err);
            return res.status(500).json({error: "Error en el servidor"})
        }

        res.json({data});
    })
}

export const crearCliente = (req, res) => {

    const {
        nombre,
        email,
        direccion,
        documento,
        ndocumento,
        telefono,
        segmentado
    } = req.body;

    if(!nombre || !email || !direccion || !documento || !ndocumento || !telefono || !segmentado) {
        return res.status(400).json({error: "Los campos no pueden ir vacíos"});
    }

    crearClienteModel(
        nombre,
        email,
        direccion,
        documento,
        ndocumento,
        telefono,
        segmentado, (err, resultado) => {
            if(err) return res.status(500).json({error: "Error al crear el cliente"});
            res.status(200).json({"msg": "Cliente creado correctamente", resultado});
        })

}

//actualizar cliente

export const actualizarCliente = (req, res) => {

    const { id} = req.params;
    const {
        nombre, email, direccion, documento, ndocumento, telefono, segmentado
    } = req.body;

    

    //validamos

    if(!nombre || !email || !direccion || !documento || !ndocumento || !telefono || !segmentado) {
        return res.status(400).json({error: "Los campos no pueden ir vacíos"});
    }
    
    actualizarClienteModel(id, nombre, email, direccion, documento, ndocumento, telefono, segmentado, (err, resultado) => {
        if(err)
            return res.status(500).json({error: "Error al actualizar"})
        res.status(200).json({"msg": "Cliente actualizado"});
    })

}

//eliinar cliente

export const eliminarCliente = (req, res) => {
    const {id} = req.params;
    eliminarClienteModel(id, (err, result) => {
        if(err)
            return res.status(500).json({error: "Error al eliminar"});
        res.status(200).json({"msg": "Cliente eliminado"})
    })
}