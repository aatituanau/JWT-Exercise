import {useState} from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({user: "", password: ""});
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:3000/login", form);
      const nuevoToken = res.data.token;
      setToken(nuevoToken);
      localStorage.setItem("token", nuevoToken);
      alert("Sesión iniciada");
    } catch (err) {
      alert("Error al entrar");
    }
  };

  const consultarApiPrivada = async () => {
    try {
      const res = await axios.get("http://localhost:3000/datos-privados", {
        headers: {Authorization: token},
      });
      setMensaje(res.data.mensaje + " Usuario: " + res.data.usuario);
    } catch (err) {
      setMensaje("Acceso denegado. El token no es válido.");
    }
  };

  const logout = () => {
    setToken("");
    localStorage.removeItem("token");
    setMensaje("");
  };

  return (
    <div style={{padding: "40px", textAlign: "center"}}>
      <h1>Sistema JWT (React + Node)</h1>

      {!token ? (
        <div style={{border: "1px solid gray", padding: "20px"}}>
          <h3>Iniciar Sesión</h3>
          <input name="user" placeholder="Usuario" onChange={handleChange} />
          <br />
          <br />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <br />
          <br />
          <button onClick={handleLogin}>Entrar</button>
        </div>
      ) : (
        <div style={{border: "1px solid green", padding: "20px"}}>
          <h3>Sesión Activa ✅</h3>
          <button onClick={consultarApiPrivada}>Ver Datos Secretos</button>
          <button onClick={logout} style={{marginLeft: "10px"}}>
            Cerrar Sesión
          </button>
          <p>{mensaje}</p>
          <div
            style={{
              marginTop: "20px",
              textAlign: "left",
              wordBreak: "break-all",
            }}
          >
            <strong>Token:</strong>
            <p style={{fontSize: "12px", color: "#f9f8f8ff"}}>{token}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
