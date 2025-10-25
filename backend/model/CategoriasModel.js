import {db} from "../db.js";

export const obtenerCategoriasModel = (limit, offset, callback) => {
    const sql = "SELECT * FROM categorias ORDER BY id ASC LIMIT ? OFFSET ?";;
    db.query(sql, [limit, offset],(err, results) => {
        if(err) return callback(err, null);
        callback(null, results);
    })
}

//para contar el total de registros (necesario para paginación)

export const contarCategoriasModel = (callback) => {
    const sql = "SELECT COUNT(*) AS total FROM categorias";
    db.query(sql, (err, result) => {
        if (err) return callback(err, null);
        callback(null, result[0].total);
    });
}

export const obtenerCategoriaIdModel = (id, callback) => {
    const sql = "SELECT * FROM categorias WHERE id = ?"
    db.query(sql, [id], (err, resultado) => {
        if(err) return callback(err, null)
        callback(null, resultado)
    })
}

//crear nueva

export const crearCategoriaModel = (nombre, estado, callback) => {
    const sql = "INSERT INTO categorias(nombre, estado, fecha_registro)VALUES(?,?, NOW())";
    db.query(sql, [nombre, estado], (err, result) => {
        if(err) {
            return callback(err, null);
        }

        callback(null, {id: result.insertId, nombre, estado});
    })
}

export const actualizarCategoriaModel = (id, nombre, estado, callback) => {
    const sql = "UPDATE categorias SET nombre = ?, estado = ? WHERE id = ?";
    db.query(sql, [nombre, estado, id], (err, result) => {
        if(err) {
            return callback(err, null);
        }
        callback(null, result);
    })

}

//eliminar Model

export const eliminarCategoriaModel = (id, callback) => {
    const sql = "DELETE FROM categorias WHERE id = ?";
    db.query(sql, [id], (err, resultado) => {
        if(err) return callback(err, null);
        callback(null, resultado);
    })
}