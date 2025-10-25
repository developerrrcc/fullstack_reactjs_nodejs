import {db} from '../db.js';

//obtener un solo registro

export const obtenerProductoIDModel= (id, callback) => {
    const sql = "SELECT * FROM productos WHERE id_producto = ?";

    db.query(sql, [id], (err, data) => {
        if(err) return callback(err, null);
        callback(null, data);
    })
}

//1.obetner todos los productos

export const obtenerProductosModel = (limit, offset, callback) => {
    const sql = `
    SELECT 
      p.id_producto, 
      p.nombre, 
      c.nombre AS categoria, 
      p.stockminimo, 
      p.stocktotal, 
      p.preciocompra, 
      p.precioventa,
      p.fecha_registro
        FROM productos AS p
        INNER JOIN categorias AS c ON c.id = p.idcategoria
        ORDER BY p.id_producto ASC
        LIMIT ? OFFSET ?;
    `;
    db.query(sql,[limit, offset], (err, result) => {
        if(err) return callback(err, null);
        callback(null, result);
    })
}

// 🧮 Contar total de productos (para paginación)
export const contarProductosModel = (callback) => {
  const sql = "SELECT COUNT(*) AS total FROM productos";
  db.query(sql, (err, result) => {
    if (err) return callback(err, null);
    callback(null, result[0].total);
  });
};

/**
 * Agregar producto
 */

export const crearProductoModel = (
    nombre,
    idcategoria,
    stockminimo,
    stocktotal,
    preciocompra,
    precioventa,
    callback
) => {

    const sql = 'INSERT INTO productos(nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa)VALUES(?,?,?,?,?,?)';
/**
 * NO OLVIDAR NOMBRE DE LA TABLA
 */
    db.query(sql, [nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa], (err, result) => {
        if(err) {
            return callback(err, null);
        }

        callback(null, result);
    })

}

/**
 * Actualizar producto
 */

export const actualizarProductoModel = (
    id_producto,
    nombre,
    idcategoria,
    stockminimo,
    stocktotal,
    preciocompra,
    precioventa,
    callback
) => {
    const sql = 'UPDATE productos SET nombre = ?, idcategoria = ?, stockminimo = ?, stocktotal = ?, preciocompra = ?, precioventa = ? WHERE id_producto = ?';

    db.query(sql, [nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa, id_producto], (err, data) => {
        if(err) {
            return callback(err, null);
        }
        callback(null, data)
    })
}

/**
 * Eliminar el producto
 */

export const eliminarProductoModel = (id, callback) => {
    const sql = 'DELETE FROM productos WHERE id_producto = ?';

    db.query(sql, [id], (err, data) => {
        if(err) {
            return callback(err, null);
        }
        callback(null, data);
    })
}