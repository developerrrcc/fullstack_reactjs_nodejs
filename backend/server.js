    /**Punto de entrada */
    import express  from 'express'
    import cors from 'cors'
    import dotenv from 'dotenv'
    import categoriasRoutes from './routes/categorias.js';
    import clientesRoutes from './routes/clientes.js'
    import usuariosRoutes    from "./routes/usuarios.js";
    import productosRouter from './routes/productos.js';

    dotenv.config();
    const app = express();

    app.use(cors());
    app.use(express.json());

    //rutas
    app.use('/api/categorias', categoriasRoutes)
    app.use('/api/clientes', clientesRoutes);
    app.use("/api/usuarios", usuariosRoutes); // todas las rutas de auth ahora estarán bajo /api
    app.use("/api/productos", productosRouter);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))