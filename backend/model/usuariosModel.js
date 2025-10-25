import {db} from '../db.js'

export const obtenerUsuarioPorEmail = (email, callback) => {
  const sql = "SELECT * FROM usuarios WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if(err) return callback(err, null);
    callback(null, results[0]);
  });
};