const express = require("express");
const app = express();

require("./conexion");

app.use(express.json());

const tareasRoutes = require("./routes/tareas");
app.use("/tareas", tareasRoutes);

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("API de tareas funcionando");
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});