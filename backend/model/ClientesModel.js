import {db} from "../db.js";

//obtener uno solo
export const obtenerClienteIdModel = (id, callback) => {
    const sql = "SELECT * FROM clientes WHERE id_cliente = ?";
    db.query(sql, [id], (err, resultado) => {
        if(err) return callback(err, null);
        callback(null, resultado);
    })
}

//obtener todos los clientes
export const obtenerClientesModel = (callback) => {
    const sql = "SELECT * FROM clientes";
    db.query(sql, (err, resultado) => {
        if(err) return callback(err, null);
        callback(null, resultado)
    })
}

//crear nuevo cliente
export const crearClienteModel = (
    nombre,
    email,
    direccion,
    documento,
    ndocumento,
    telefono,
    segmentado,
    callback
) => {

    const sql = "INSERT INTO clientes(nombre, email, direccion, documento, ndocumento, telefono, segmentado)VALUES(?,?,?,?,?,?,?)";
    db.query(sql, [nombre, email, direccion, documento, ndocumento, telefono, segmentado], (err, resultado) => {

        if(err) {
            return callback(err, null);
        }

        callback(null, resultado);

    })

}

//actualizar cliente
export const actualizarClienteModel = (
    id_cliente,
    nombre,
    email,
    direccion,
    documento,
    ndocumento,
    telefono,
    segmentado,
    callback
) => {

    const sql = "UPDATE clientes SET nombre = ?, email = ?, direccion = ?, documento = ?, ndocumento = ?, telefono = ?, segmentado = ? WHERE id_cliente = ?";

    db.query(sql, [nombre, email, direccion, documento, ndocumento, telefono, segmentado, id_cliente], (err, resultado) => {
        if(err) {
            return callback(err, null);
        }
        callback(null, resultado);
    })

}

//eliminar el cliente

export const eliminarClienteModel = (id, callback) => {
    const sql = "DELETE FROM clientes WHERE id_cliente = ?";
    db.query(sql, [id], (err, result) => {
        if(err) {
            return callback(err, null);
        }
        
        callback(null, result);
    })
}