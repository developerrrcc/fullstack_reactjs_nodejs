
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";


function EditarProducto() {
    
    const { id } = useParams();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState("");

    //cargar el componente con el atributo

    useEffect(() => {
        /**
         * Cargamos dinamicamente el id
         */
        const fetchProductos = async () => {
            const res = await axios.get(`http://localhost:3000/productos/${id}`);
            setNombre(res.data.nombre);
            setDescripcion(res.data.descripcion);
            setCategoria(res.data.categoria);
            setPrecio(res.data.precio);
            setStock(res.data.stock);
            
        }

        fetchProductos();
    }, [id]);

    const actualizarProducto = async (e) => {
        e.preventDefault();
        await axios.put(`http://localhost:3000/productos/${id}`, {
            nombre, descripcion, categoria, precio, stock
        });

        Swal.fire({
            title: "Producto Actualizado",
            text: "El paciente ha sido actualizado exitosamente",
            icon: "success"
        }).then((r) => {
            navigate('/lista-productos');
        })
    }

    return(
        <div className="w3-container w3-padding w3-content" style={{maxWidth: "480px"}}>
            <h2 className="w3-text-center w3-text-blue"><b>Editar Producto</b></h2>
            <form
                className="w3-card w3-padding w3-container" 
                onSubmit={actualizarProducto}>

                                <p>
                    <label htmlFor="" className="w3-text-grey">Nombre Producto:</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejemplo: (Laptop)"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        type="text" 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Descripción</label>
                    <input
                        className="w3-input w3-border w3-border"
                        placeholder="Ejm.Laptop Empresarial i7"
                        value={descripcion} 
                        onChange={(e) => setDescripcion(e.target.value)}
                        type="text" 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Categoría</label>
                    <select 
                        className="w3-select w3-input w3-border w3-round"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                    >

                        <option value="">Selecciona una categoría</option>
                        <option value="Computadoras">Computadoras</option>
                        <option value="Periféricos">Periféricos</option>
                        <option value="Accesorios">Accesorios</option>
                        <option value="Redes">Redes</option>
                        <option value="Software">Software</option>

                    </select>
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Precio S/.</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 2.500"
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                        min={1} 
                        type="number"
                        step={0.1} 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Stock</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 20" 
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        min={1} 
                    />
                </p>

                <p>
                    <button
                        className="w3-btn w3-block w3-green w3-card w3-round" 
                        type="submit">
                            Actualizar Producto
                    </button>
                </p>

            </form>
        </div>
    );

}

export default EditarProducto;