import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/usuarios", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
      navigate("/");
    } catch (err) {
        Swal.fire({
            title: "Error en el Login",
            text: `${err.response?.data?.error}`,
            icon: "error"
        })
    //   alert(err.response?.data?.error || "Error en login");
    }
  };

  return (
    // <form onSubmit={handleSubmit}>
    //   <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
    //   <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
    //   <button type="submit">Login</button>
    // </form>

    <div className="w3-content w3-card-4 w3-padding-64 w3-round-large" style={{marginTop:"96px", maxWidth:"350px"}}>
        <h3 className="w3-center w3-section">
            <b>Inicio de Sesion</b> <i className="fa-solid fa-lock"></i>
        </h3>

        <section className="w3-padding">
            <div className="w3-content" style={{maxWidth: "350px"}}>

                <form onSubmit={handleSubmit}>

                    <div className="w3-row-padding">
                
                        <div class="w3-col l12">

                            <label className="w3-small w3-text-grey">TU Email</label>

                            <input
                                className="w3-input w3-border w3-small w3-margin-bottom" 
                                type="email" 
                                value={email} 
                                onChange={e => setEmail(e.target.value)}
                                autoComplete="on"
                            />
                        </div>

                        <div class="w3-col l12">

                            <label className="w3-small w3-text-grey">TU Password</label>

                            <input
                                className="w3-input w3-border w3-small w3-margin-bottom" 
                                type="password" 
                                value={password} 
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                    </div>
                    <div className="w3-row-padding">
                    
                        <div class="w3-col l12">
                            <input type="submit" className="w3-button w3-block w3-blue" value="INGRESAR"/>
                        </div>

                    </div>
                </form>

            </div>
        </section>
    </div>
  );
};

export default Login;
