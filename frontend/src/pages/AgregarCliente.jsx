import { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";


function AgregarCliente() {

    //Estados
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [direccion, setDireccion] = useState("");
    const [documento, setDocumento] = useState("");
    const [numeroDocumento, setNumeroDocumento] = useState("");
    const [telefono, setTelefono] = useState("");
    const [segmentado, setSegmentado] = useState("");
    const navigate = useNavigate();

    const agregarCliente = async (e) => {
        e.preventDefault();
        
        //validar
        if(!nombre || !email || !direccion || !documento || !numeroDocumento || !telefono || !segmentado) {
            Swal.fire({
                title: "Datos incompletos",
                text: "Todos los campos son obligatoris",
                icon: "warning"
            });
            return;
        }

        //enviar al servidor

        await axios.post('http://localhost:3000/api/clientes', {
            nombre,
            email,
            direccion,
            documento,
            ndocumento: numeroDocumento,
            telefono,
            segmentado
        })

        Swal.fire({
            title: "Cliente registrado",
            text: "El Producto ha sido registrado exitosamente",
            icon: "success"
        }).then((r) => {
            navigate('/clientes');
        })
    }

    return(
        <div className="w3-containe w3-content w3-padding" style={{maxWidth: "480px"}}>
            <h2 className="w3-center w3-text-blue"><b>Agregar Cliente</b></h2>
            <form
                className="w3-card w3-container w3-padding"
                onSubmit={agregarCliente} 
                >
                
                <p>
                    <label htmlFor="" className="w3-text-grey">Nombre Cliente:</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejemplo: Jhon Doe"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        type="text" 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Email</label>
                    <input
                        className="w3-input w3-border w3-border"
                        placeholder="Ejm. correo@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email" 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Direccion</label>
                    <input
                        className="w3-input w3-border w3-border"
                        placeholder="Jr. Calle avenida 123"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                        type="text" 
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Documento</label>
                    <select 
                        className="w3-select w3-input w3-border w3-round"
                        value={documento}
                        onChange={(e) => setDocumento(e.target.value)}
                    >

                        <option value="">Selecciona un Documento</option>
                        <option value="DNI">DNI</option>
                        <option value="RUC">RUC</option>

                    </select>
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">N° Documento</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="43089658"
                        value={numeroDocumento}
                        onChange={(e) => setNumeroDocumento(e.target.value)}
                        type="number"
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Teléfono</label>
                    <input
                        className="w3-input w3-border w3-round"
                        placeholder="Ejm. 987456321"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        type="tel"
                    />
                </p>

                <p>
                    <label htmlFor="" className="w3-text-grey">Segmentación</label>
                    <select 
                        className="w3-select w3-input w3-border w3-round"
                        value={segmentado}
                        onChange={(e) => setSegmentado(e.target.value)}
                    >

                        <option value="">Selecciona un estado</option>
                        <option value="Registrado">Registrado</option>
                        <option value="Pendiente">Pendiente</option>
                        <option value="Completado">Completado</option>
                        <option value="Rechazado">Rechazado</option>

                    </select>
                </p>

                <p>
                    <button
                        className="w3-btn w3-block w3-green w3-card w3-round" 
                        type="submit">
                            Agregar Cliente
                    </button>
                </p>

            </form>
       </div>
    );
}
export default AgregarCliente;