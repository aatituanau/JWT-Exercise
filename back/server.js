const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const SECRET_KEY = "mi_firma_secreta";

app.post("/login", (req, res) => {
  const {user, password} = req.body;

  if (user === "admin" && password === "1234") {
    const token = jwt.sign({nombre: user}, SECRET_KEY, {expiresIn: "1h"});
    return res.json({token});
  }

  if (user === "user" && password === "1234") {
    const token = jwt.sign({nombre: user}, SECRET_KEY, {expiresIn: "1h"});
    return res.json({token});
  }

  res.status(401).json({error: "Credenciales inválidas"});
});

app.get("/datos-privados", (req, res) => {
  const token = req.headers["authorization"];

  if (!token) return res.status(401).json({error: "No enviado el token"});

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({error: "Token vencido o falso"});

    res.json({
      mensaje: "¡Bienvenido al panel de control!",
      usuario: decoded.nombre,
    });
  });
});

app.listen(3000, () =>
  console.log("Servidor corriendo en http://localhost:3000")
);
