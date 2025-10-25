
import { useState, useEffect } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";


function AgregarProducto() {

    const [nombre, setNombre] = useState("");
    const [idcategoria, setIdCategoria] = useState("");
    const [stockminimo, setStockMinimo] = useState("");
    const [stocktotal, setStockTotal] = useState("");
    const [preciocompra, setPrecioCompra] = useState("");
    const [precioventa, setPrecioVenta] = useState("");
    const navigate = useNavigate();

    const [categorias, setCategorias] = useState([]);

    const cargarCategorias = async () => {

        const res = await axios.get('http://localhost:3000/api/categorias');
        setCategorias(res.data.data)

    }

    useEffect(() => {
        cargarCategorias();
    }, []);

    const saveProduct = async (e) => {
        e.preventDefault();
       if(!nombre || !idcategoria || !stockminimo || !stocktotal || !preciocompra || !precioventa) {

            Swal.fire({
                title: "Datos incompletos",
                text: "Todos los campos son obligatoris",
                icon: "warning"
            });
            return;

       }

       //enviar el formulario

       await axios.post('http://localhost:3000/api/productos', {
        nombre, idcategoria, stockminimo, stocktotal, preciocompra, precioventa
       })
       Swal.fire({
            title: "Cliente registrado",
            text: "El Producto ha sido registrado exitosamente",
            icon: "success"
        }).then((r) => {
            navigate('/lista-productos');
        })
    }

    return(
       <div className="w3-containe w3-content w3-padding" style={{maxWidth: "480px"}}>
            <h2 className="w3-center w3-text-blue"><b>Agregar Producto</b></h2>
            <form
                className="w3-card w3-container w3-padding" 
                onSubmit={saveProduct}>
                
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
                    <label htmlFor="" className="w3-text-grey">Categoría</label>
                    <select
                        value={idcategoria}
                        onChange={(e) => setIdCategoria(e.target.value)} 
                        className="w3-select w3-input w3-border w3-round"
                    >

                        <option value="">Selecciona una categoria...</option>
                        {
                            categorias.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                            ))
                        }

                    </select>
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Stock Total</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 20"
                        value={stocktotal}
                        onChange={(e) => setStockTotal(e.target.value)} 
                        type="number"
                        min={1} 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Stock Mínimo</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 20"
                        value={stockminimo}
                        onChange={(e) => setStockMinimo(e.target.value)} 
                        type="number"
                        min={1} 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Precio Compra S/.</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 2.500"
                        onChange={(e) => setPrecioCompra(e.target.value)}
                        value={preciocompra}
                        min={1} 
                        type="number"
                        step={0.1} 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Precio Venta S/.</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 2.500"
                        value={precioventa}
                        onChange={(e) => setPrecioVenta(e.target.value)}
                        min={1} 
                        type="number"
                        step={0.1} 
                    />
                </p>

                <p>
                    <button
                        className="w3-btn w3-block w3-green w3-card w3-round" 
                        type="submit">
                            Agregar Producto
                    </button>
                </p>

            </form>
       </div>
    );
}

export default AgregarProducto;