import express from "express";
import { login } from "../controllers/usuariosController.js";

const router = express.Router();

// Login
router.post("/", login);

// Opcional: registro
// router.post("/registro", registro);

export default router;
