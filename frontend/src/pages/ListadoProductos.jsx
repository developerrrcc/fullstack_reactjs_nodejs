import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ListadoProductos() {

    const [productos, setProductos] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    //listar productos

    const listarProductos = async (pagina = 1) => {
        const res = await axios.get(`http://localhost:3000/api/productos?page=${pagina}&limit=5`);
        setProductos(res.data.data)
        setPage(res.data.pagination.page);
        setTotalPages(res.data.pagination.totalPages);
    }

    useEffect(() => {
        listarProductos()
    }, []);

    //eliminar producto

    const eliminarProducto = async (id) => {

        Swal.fire({
            title: "¿Estás seguro de eliminar éste producto?",
            text: "Si lo haces no podrás revertir la acción",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            cancelButtonText: "Cancelar"
        }).then(async (result) => {

            if(result.isConfirmed) {

                try {

                    await axios.delete(`http://localhost:3000/api/productos/${id}`);
                    setProductos(productos.filter(p => p.id !== id))
                    Swal.fire({
                        title: "Eliminado",
                        text: "El Producto ha sido eliminado correctamente",
                        icon: "success"
                    });
                    listarProductos()
                    
                } catch (error) {
                    Swal.fire({
                        title: "Error",
                        text: "No se pudo eliminar el paciente",
                        icon: "error"
                    });
                }

            }

        })

    }

    return(
        <>
            <div className="w3-container w3-section">

                <Link 
                    className="w3-btn w3-margin-bottom w3-small w3-round w3-green"
                    to="/agregar-producto">
                        Agregar Producto
                </Link>
                <table className="w3-table-all w3-small">
                    <thead>
                        <tr className="">
                            <th>#</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Stock Mínimo</th>
                            <th>Stock Total</th>
                            <th>Precio Compra</th>
                            <th>Precio Venta</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map(p => (
                            <tr key={p.id_producto}>
                                <td>{p.id_producto}</td>
                                <td>{p.nombre}</td>
                                <td>{p.categoria}</td>
                                <td>{p.stockminimo}. UNID</td>
                                <td>{p.stocktotal}. UNID</td>
                                <td>S/. {p.preciocompra}</td>
                                <td>S/. {p.precioventa}</td>
                                <td>
                                    <Link
                                    to={`/editar-producto/${p.id_producto}`}
                                    className='w3-btn w3-tiny w3-card w3-round w3-border w3-margin-right'
                                    >
                                        EDITAR <i className="fa-solid fa-pen-to-square"></i>
                                    </Link>
                                    <button 
                                        className="w3-btn w3-tiny w3-round w3-danger"
                                        onClick={() => eliminarProducto(p.id_producto)}    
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
                                onClick={() => listarProductos(page - 1)}
                            >
                                 <i className="fa-solid fa-chevron-left"></i>
                            </button>

                            <span className="w3-margin-left w3-margin-right">
                                Página {page} de {totalPages}
                            </span>
                            <button
                                className="w3-button w3-small w3-border"
                                disabled={page >= totalPages}
                                onClick={() => listarProductos(page + 1)}
                            >
                                <i className="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
            </div>
        </>
    );

}

export default ListadoProductos;