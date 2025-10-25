
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

    function Categorias() {

        const [nombre, setNombre] = useState("");
        const [estado, setEstado] = useState("");
        const [modoEdicion, setModoEdicion] = useState(false);
        const [id, setId] = useState(null);
        const [categorias, setCategorias] = useState([]);

        const navigate = useNavigate();
        const { idCategoria } = useParams();

        const [page, setPage] = useState(1);
        const [totalPages, setTotalPages] = useState(1);

        const cargarCategorias = async (pagina = 1) => {
            try {
                const res = await axios.get(`http://localhost:3000/api/categorias?page=${pagina}&limit=5`);
                setCategorias(res.data.data);
                setPage(res.data.pagination.page);
                setTotalPages(res.data.pagination.totalPages);
            } catch (error) {
                console.error("Error al cargar categorías:", error);
            }
        };

        //cargar datos si estan editando

        useEffect(() => {

            cargarCategorias()
        }, [idCategoria]);

        //Guardar o editar categoria según el uso

        const guardarCategoria = async(e) => {
            e.preventDefault();
            
            if(!nombre || !estado) {
                Swal.fire({
                    title: "Datos incompletos",
                    text: "Todos los campos son obligatoris",
                    icon: "warning"
                });
                return;
            }
            //fecha por defecto
            const fecha_registro = new Date().toISOString().slice(0,19).replace("T", " ");
            
            if(modoEdicion) {

                console.log("Editando:", id, nombre, estado);
                //editar
                await axios.put(`http://localhost:3000/api/categorias/${id}`, {
                    nombre,
                    estado,
                    fecha_registro
                });

                 Swal.fire({
                    icon: "success",
                    title: "Categoría actualizada correctamente"
                });
            } else {

                //agregar
                await axios.post('http://localhost:3000/api/categorias', {
                    nombre, estado, fecha_registro
                });

                Swal.fire({
                    icon: "success",
                    title: "Categoría agregada correctamente"
                });

            }

            setNombre("");
            setEstado("");
            setModoEdicion(false);
            setId(null)
            await cargarCategorias();
            
        }

        //eliminar categoria:

        const eliminarCategoria = async(id) => {
            const confirm = await Swal.fire({
                title: "¿Eliminar categoría?",
                text: "Esta acción no se puede deshacer",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Sí, eliminar",
                cancelButtonText: "Cancelar",
            });

            if(confirm.isConfirmed) {
                await axios.delete(`http://localhost:3000/api/categorias/${id}`);
                Swal.fire({ icon: "success", title: "Categoría eliminada" });
                cargarCategorias()
            }
        }


        return(
            <div className="w3-container w3-section">
                
                <div className="w3-row-padding">

                    <div className="w3-col l4 s8 m6">
                        <form
                            className="w3-card w3-container w3-padding"
                            onSubmit={guardarCategoria}
                        >
                            <div className={`w3-container w3-center ${modoEdicion ? "w3-blue" : "w3-green"}`}>
                                <h5>{modoEdicion ? "Editar Categoría" : "Agregar Categoría"}</h5>
                            </div>
                            <p>
                                <label htmlFor="" className="w3-text-grey">Nombre Categoría:</label>
                                <input
                                    className="w3-input w3-border w3-round"
                                    placeholder="Ejemplo: Computadoras"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)} 
                                    type="text" 
                                />
                            </p>

                            <p>
                                <label htmlFor="" className="w3-text-grey">Estado</label>
                                <select 
                                    className="w3-select w3-border w3-round"
                                    value={estado}
                                    onChange={(e) => setEstado(e.target.value)}
                                >
                                    <option value="">Selecciona un estado</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>

                                </select>
                            </p>

                            <p>
                                <button
                                    className={`w3-btn ${modoEdicion ? "w3-blue" : "w3-green"} w3-small w3-round w3-card`} 
                                    type="submit"
                                >
                                   {modoEdicion ? "Actualizar Producto": "Agregar Producto"} <i className="fa-solid fa-folder-plus"></i>
                                </button>
                            </p>

                        </form>
                    </div>

                    <div className="w3-col l8 s4 m6">
                        <table className="w3-table-all w3-small">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Nombre</th>
                                    <th>Estado</th>
                                    <th>Fecha Regi  stro</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categorias.map((cat) => (
                                    <tr key={cat.id}>
                                        <td>{cat.id}</td>
                                        <td>{cat.nombre}</td>
                                        <td>{cat.estado}</td>
                                        <td>{cat.fecha_registro}</td>
                                        <td>
                                            <button
                                                className="w3-btn w3-tiny w3-border w3-margin-right w3-round"
                                                onClick={() => {
                                                    setModoEdicion(true)
                                                    setNombre(cat.nombre)
                                                    setEstado(cat.estado)
                                                    setId(cat.id)
                                                }}
                                            >
                                                EDITAR <i className="fa-solid fa-pen-to-square"></i>
                                            </button>

                                            <button 
                                                className="w3-btn w3-tiny w3-round w3-danger"
                                                onClick={() => eliminarCategoria(cat.id)}    
                                            >
                                                ELIMINAR <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="w3-right w3-margin-top">

                            <button
                                className="w3-button w3-small w3-border"
                                disabled={page <= 1}
                                onClick={() => cargarCategorias(page - 1)}
                            >
                                 <i className="fa-solid fa-chevron-left"></i>
                            </button>

                            <span className="w3-margin-left w3-margin-right">
                                Página {page} de {totalPages}
                            </span>
                            <button
                                className="w3-button w3-small w3-border"
                                disabled={page >= totalPages}
                                onClick={() => cargarCategorias(page + 1)}
                            >
                                <i className="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        );
    }

    export default Categorias;