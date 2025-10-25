import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { obtenerUsuarioPorEmail } from "../model/usuariosModel.js";
import dotenv from "dotenv";
dotenv.config();

export const login = (req, res) => {
  const { email, password } = req.body;

  obtenerUsuarioPorEmail(email, async (err, usuario) => {
    if(err) return res.status(500).json({ error: "Error en servidor" });
    if(!usuario) return res.status(401).json({ error: "Usuario no encontrado" });

    const passCorrecta = await bcrypt.compare(password, usuario.password);
    if(!passCorrecta) return res.status(401).json({ error: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );  

    res.json({ token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email } });
  });
};
