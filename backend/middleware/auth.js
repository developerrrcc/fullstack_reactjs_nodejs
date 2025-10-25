// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";

// dotenv.config(); // importante

// export const verifyToken = (req, res, next) => {
//     const token = req.headers["authorization"]?.split(" ")[1]; // "Bearer token"
//     if (!token) return res.status(401).json({ error: "No autorizado" });

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded; // información del usuario
//         next();
//     } catch (err) {
//         return res.status(401).json({ error: "Token inválido" });
//     }
// };
