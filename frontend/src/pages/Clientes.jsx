import { useState, useEffect } from 'react';
import { Link} from 'react-router-dom'
import axios from 'axios';

function Clientes() {

    const [clientes, setClientes] = useState([]);

    const listarClientes = async () => {
        const res = await axios.get('http://localhost:3000/api/clientes');

        setClientes(res.data.data)
    }

    useEffect(() => {
        listarClientes();
    }, []);

    //eliminar cliente

    const eliminarCliente = async (id) => {
        Swal.fire({
            title: "¿Estás seguro de eliminar éste cliente?",
            text: "Si lo haces no podrás revertir la acción",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            cancelButtonText: "Cancelar"
        }).then(async (r) => {
            if(r.isConfirmed) {

                try {

                    await axios.delete(`http://localhost:3000/api/clientes/${id}`);
                    Swal.fire({ icon: "success", title: "Categoría eliminada" });
                    listarClientes()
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
        <div className="w3-container w3-section">
            <Link
                className='w3-btn w3-margin-bottom w3-small w3-round w3-green'
                to='/agregar-cliente'
            >
                Agregar Cliente <i className="fa-solid fa-user-plus"></i>
            </Link>
            <table className='w3-table-all w3-small'>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nombres</th>
                        <th>Email</th>
                        <th>Documento</th>
                        <th>N° Docum.</th>
                        <th>Teléfono</th>
                        <th>Segmentado</th>
                        <th>Estado</th>
                        <th>Fecha Registro</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map((cli) => (
                        <tr key={cli.id_cliente}>
                            <td>{cli.id_cliente}</td>
                            <td>{cli.nombre}</td>
                            <td>{cli.email}</td>
                            <td>{cli.documento}</td>
                            <td>{cli.ndocumento}</td>
                            <td>{cli.telefono}</td>
                            <td>
                                {cli.segmentado === "Registrado" && (
                                    <span className="w3-text-blue">
                                    <i className="fa-solid fa-user-check"></i> Registrado
                                    </span>
                                )}

                                {cli.segmentado === "Pendiente" && (
                                    <span className="w3-text-orange">
                                    <i className="fa-solid fa-hourglass-half"></i> Pendiente
                                    </span>
                                )}

                                {cli.segmentado === "Completado" && (
                                    <span className="w3-text-green">
                                    <i className="fa-solid fa-circle-check"></i> Completado
                                    </span>
                                )}

                                {cli.segmentado === "Rechazado" && (
                                    <span className="w3-text-red">
                                    <i className="fa-solid fa-circle-xmark"></i> Rechazado
                                    </span>
                                )}
                            </td>

                            <td>
                                {cli.estado === 1 ? (
                                    <span className="w3-tag w3-green w3-round">
                                        <i className="fa-solid fa-circle-check"></i> Activo
                                    </span>
                                    ) : (
                                    <span className="w3-tag w3-red w3-round">
                                        <i className="fa-solid fa-circle-xmark"></i> Inactivo
                                    </span>
                                )}
                            </td>
                            <td>{cli.fecha_registro}</td>
                            <td>
                                <Link
                                    to={`/editar-cliente/${cli.id_cliente}`}
                                    className='w3-btn w3-tiny w3-card w3-round w3-border'
                                >
                                    <i className="fa-solid fa-pen-to-square"></i>
                                </Link>
                                <button
                                    className='w3-btn w3-danger w3-tiny w3-round'
                                    onClick={() => eliminarCliente(cli.id_cliente)}
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Clientes;