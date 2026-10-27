const express = require("express");
const cors = require("cors");

const app = express();

require("./conexion");

// Permitir solicitudes desde nuestro proyecto React
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Rutas de tareas
const tareasRoutes = require("./routes/tareas");
app.use("/tareas", tareasRoutes);

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("API de tareas funcionando");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});